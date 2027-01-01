import { bookOffer, money } from "@/config/book";
import { sendToTelegram } from "@/lib/leads";

export const dynamic = "force-dynamic";

// простая защита от спама: не больше 5 заявок за 10 минут с одного адреса
const WINDOW = 10 * 60 * 1000;
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, " ").trim().slice(0, max) : "";

// 8 7XX… и 7XX… приводим к +7 7XX…; номера других стран оставляем как есть
function normalizePhone(raw: string) {
  let d = raw.replace(/\D/g, "");
  if (d.length === 11 && d.startsWith("8")) d = `7${d.slice(1)}`;
  if (d.length === 10) d = `7${d}`;
  return d.length >= 11 && d.length <= 15 ? d : null;
}

// Форма на sapnum.com/consult шлёт заявки сюда же, поэтому этому сайту разрешён запрос с другого домена.
const ALLOWED = new Set(["https://sapnum.com", "https://www.sapnum.com"]);
function cors(request: Request): HeadersInit {
  const origin = request.headers.get("origin");
  return origin && ALLOWED.has(origin)
    ? { "Access-Control-Allow-Origin": origin, "Access-Control-Allow-Methods": "POST", "Access-Control-Allow-Headers": "Content-Type", Vary: "Origin" }
    : {};
}

export function OPTIONS(request: Request) {
  return new Response(null, { status: 204, headers: cors(request) });
}

export async function POST(request: Request) {
  const res = await handle(request);
  for (const [k, v] of Object.entries(cors(request))) res.headers.set(k, v);
  return res;
}

const PLACES: Record<string, string> = { hero: "на первом экране", top: "первая, после описания предложения", grant: "вторая, в разделе про грант", bottom: "третья, внизу страницы", order: "в блоке предзаказа", after: "окно после нажатия на WhatsApp: возможно, WhatsApp у человека не открылся" };

// Ответ содержит только код ошибки: тексты на двух языках лежат в форме.
const fail = (code: "bad" | "name" | "phone" | "limit" | "send", status: number) => Response.json({ error: code }, { status });

async function handle(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
    if (!body || typeof body !== "object") throw new Error();
  } catch {
    return fail("bad", 400);
  }

  // скрытое поле-ловушка для ботов: делаем вид, что всё хорошо
  if (clean(body.website, 100)) return Response.json({ ok: true });

  const name = clean(body.name, 80);
  const phone = normalizePhone(clean(body.phone, 40));
  if (name.length < 2) return fail("name", 400);
  if (!phone) return fail("phone", 400);

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (limited(ip)) return fail("limit", 429);

  const time = new Date().toLocaleString("ru-RU", { timeZone: "Asia/Almaty", day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
  // Вопрос необязателен, ad это метка объявления из ссылки (utm_content). Вопрос есть только в форме sapnum.com.
  const question = clean(body.question, 500);
  const ad = clean(body.ad, 80);
  const kk = body.lang === "kk";
  const [title, page] =
    body.site === "sapnum"
      ? ["Новая заявка: бесплатный совет, потом личный разбор", kk ? "sapnum.com/kk/consult (казахская)" : "sapnum.com/consult"]
      : body.site === "book"
        ? [`Новая заявка: предзаказ книги «Тетрадь в клетку», ${money(bookOffer.price)}`, kk ? "/kz/book (казахская)" : "/book (русская)"]
        : ["Новая заявка: размещение на SAPNUM за 15 000 ₸", kk ? "/kz/promo (казахская)" : "/promo (русская)"];
  const text = [
    title,
    `Имя: ${name}`,
    `Телефон: +${phone}`,
    `Написать в WhatsApp: https://wa.me/${phone}`,
    ...(question ? [`Что хочет решить: ${question}`] : []),
    ...(ad ? [`Объявление: ${ad}`] : []),
    `Страница: ${page}`,
    `Форма: ${(typeof body.place === "string" && PLACES[body.place]) || "не указана"}`,
    `Время: ${time}`,
  ].join("\n");

  return (await sendToTelegram(text)) ? Response.json({ ok: true }) : fail("send", 502);
}
