// Участники, заказы и ID участников в файле на Mac: ~/OzgerimData/promo.json.
// Правила те же, что в supabase/schema.sql. Перед первым изменением за день делается копия в backups/.
import { copyFile, mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import path from "node:path";
import { randomInt } from "node:crypto";
import type { Overview } from "@/components/admin-promo";
import type { Result } from "@/app/admin/promo/actions";

const DIR = process.env.PROMO_DATA_DIR || path.join(homedir(), "OzgerimData");
const FILE = path.join(DIR, "promo.json");

type Participant = { id: number; phone: string; name: string; city: string; code: string };
type Order = { id: number; participant: number; qty: number; ref: number | null; status: "pending" | "paid" | "refunded"; capi_sent_at?: string | null; created_at: string; paid_at: string | null };
type Num = { number: number; participant: number; order: number; kind: "book" | "ref"; friend: number | null; void: boolean };
type Db = {
  participants: Participant[];
  orders: Order[];
  numbers: Num[];
  registry: [number, string][];
  registry_made_at: string | null;
};

const empty = (): Db => ({ participants: [], orders: [], numbers: [], registry: [], registry_made_at: null });

async function load(): Promise<Db> {
  try {
    return JSON.parse(await readFile(FILE, "utf8")) as Db;
  } catch (e) {
    // нет файла — начинаем с пустого; повреждённый файл не затираем, а показываем ошибку
    if ((e as NodeJS.ErrnoException).code === "ENOENT") return empty();
    throw e;
  }
}

async function save(db: Db) {
  await mkdir(path.join(DIR, "backups"), { recursive: true, mode: 0o700 });
  const day = new Date().toLocaleDateString("sv-SE");
  await copyFile(FILE, path.join(DIR, "backups", `promo-${day}.json`), 1 /* не перезаписывать */).catch(() => {});
  await writeFile(`${FILE}.tmp`, JSON.stringify(db, null, 1), { mode: 0o600 });
  await rename(`${FILE}.tmp`, FILE);
}

// изменения по очереди, чтобы два нажатия подряд не затёрли друг друга
let queue: Promise<unknown> = Promise.resolve();
function change(fn: (db: Db) => Result): Promise<Result> {
  const run = queue.then(async () => {
    const db = await load();
    const result = fn(db);
    if (!result.error) await save(db);
    return result;
  });
  queue = run.catch(() => {});
  return run;
}

const nextId = (list: number[]) => list.reduce((max, n) => Math.max(max, n), 0) + 1;

function normPhone(p: string) {
  const d = p.replace(/\D/g, "");
  if (d.length === 11 && d.startsWith("8")) return `7${d.slice(1)}`;
  return d.length === 10 ? `7${d}` : d;
}

function newCode(db: Db) {
  const abc = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code: string;
  do code = Array.from({ length: 6 }, () => abc[randomInt(abc.length)]).join("");
  while (db.participants.some((p) => p.code === code));
  return code;
}

const isActive = (db: Db, id: number) => db.numbers.some((n) => n.participant === id && n.kind === "book" && !n.void);
const validNumbers = (db: Db) => db.numbers.filter((n) => !n.void && isActive(db, n.participant));

// один бонусный ID за одного друга
function grantRef(db: Db, o: Order) {
  if (!o.ref || o.status !== "paid" || o.ref === o.participant || !isActive(db, o.ref)) return;
  if (db.numbers.some((n) => n.kind === "ref" && !n.void && n.participant === o.ref && n.friend === o.participant)) return;
  db.numbers.push({ number: nextId(db.numbers.map((n) => n.number)), participant: o.ref, order: o.id, kind: "ref", friend: o.participant, void: false });
}

function confirm(db: Db, id: number): Result {
  const o = db.orders.find((x) => x.id === id);
  if (!o || o.status !== "pending") return { error: "Заказ не найден или уже обработан" };
  const today = new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Almaty" });
  if (today > "2027-05-01") return { error: "Период покупок закончился 1 мая 2027 года" };
  o.status = "paid";
  o.paid_at = new Date().toISOString();
  const numbers: number[] = [];
  for (let i = 0; i < o.qty; i++) {
    const number = nextId(db.numbers.map((n) => n.number));
    db.numbers.push({ number, participant: o.participant, order: o.id, kind: "book", friend: null, void: false });
    numbers.push(number);
  }
  grantRef(db, o);
  const p = db.participants.find((x) => x.id === o.participant)!;
  return { ok: true, numbers, phone: p.phone, code: p.code, order: { id: o.id, qty: o.qty } };
}

export function addOrder(input: { name: string; phone: string; city: string; qty: number; ref: string; paid: boolean }) {
  return change((db) => {
    const phone = normPhone(input.phone);
    const code = input.ref.trim().toUpperCase();
    if (input.name.trim().length < 2) return { error: "Укажите имя" };
    if (phone.length < 11) return { error: "Укажите телефон с кодом страны" };
    if (!(input.qty >= 1 && input.qty <= 100)) return { error: "Количество комплектов — от 1 до 100" };
    const ref = code ? db.participants.find((p) => p.code === code) : undefined;
    if (code && !ref) return { error: "Промокод не найден" };
    let p = db.participants.find((x) => x.phone === phone);
    if (ref && p && ref.id === p.id) return { error: "Себя пригласить нельзя: это промокод самого покупателя" };
    if (!p) {
      p = { id: nextId(db.participants.map((x) => x.id)), phone, name: input.name.trim(), city: input.city.trim(), code: newCode(db) };
      db.participants.push(p);
    }
    const o: Order = { id: nextId(db.orders.map((x) => x.id)), participant: p.id, qty: input.qty, ref: ref?.id ?? null, status: "pending", created_at: new Date().toISOString(), paid_at: null };
    db.orders.push(o);
    return input.paid ? confirm(db, o.id) : { ok: true };
  });
}

export const confirmOrder = (id: number) => change((db) => confirm(db, id));

// Данные оплаченного заказа для отправки покупки в Meta.
export async function paidOrderForCapi(id: number) {
  const db = await load();
  const o = db.orders.find((x) => x.id === id);
  const p = o && db.participants.find((x) => x.id === o.participant);
  return o && p && o.status === "paid" ? { id: o.id, qty: o.qty, phone: p.phone, sent: !!o.capi_sent_at } : null;
}

export const markCapiSent = (id: number) =>
  change((db) => {
    const o = db.orders.find((x) => x.id === id);
    if (o) o.capi_sent_at = new Date().toISOString();
    return { ok: true };
  });

export function refundOrder(id: number) {
  return change((db) => {
    const o = db.orders.find((x) => x.id === id);
    if (!o || o.status === "refunded") return { error: "Заказ не найден или уже отменён" };
    o.status = "refunded";
    db.numbers.filter((n) => n.order === o.id).forEach((n) => (n.void = true));
    // если друг купил по коду ещё раз, бонусный ID переходит на другой его заказ
    db.orders.filter((x) => x.participant === o.participant && x.status === "paid").forEach((x) => grantRef(db, x));
    return { ok: true };
  });
}

export function makeRegistry() {
  return change((db) => {
    db.registry = validNumbers(db)
      .map((n): [number, string] => [n.number, db.participants.find((p) => p.id === n.participant)!.phone.slice(-4)])
      .sort((a, b) => a[0] - b[0]);
    db.registry_made_at = new Date().toISOString();
    return { ok: true };
  });
}

export async function registry() {
  return (await load()).registry;
}

export async function overview(): Promise<Overview> {
  const db = await load();
  const valid = validNumbers(db);
  const byId = new Map(db.participants.map((p) => [p.id, p]));
  return {
    paid_books: db.orders.filter((o) => o.status === "paid").reduce((sum, o) => sum + o.qty, 0),
    registry_made_at: db.registry_made_at,
    registry_count: db.registry.length,
    participants: [...db.participants].reverse().map((p) => ({
      ...p,
      numbers: valid.filter((n) => n.participant === p.id).map((n) => n.number).sort((a, b) => a - b),
      friends: valid.filter((n) => n.participant === p.id && n.kind === "ref").length,
    })),
    orders: [...db.orders].reverse().map((o) => ({
      id: o.id,
      name: byId.get(o.participant)!.name,
      phone: byId.get(o.participant)!.phone,
      qty: o.qty,
      status: o.status,
      capi_sent: !!o.capi_sent_at,
      ref_code: o.ref ? byId.get(o.ref)!.code : null,
      created_at: o.created_at,
    })),
  };
}
