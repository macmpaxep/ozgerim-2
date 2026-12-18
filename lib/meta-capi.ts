// Серверное событие Purchase для Meta (Conversions API). Вызывается из админки на Mac,
// когда менеджер подтверждает оплату заказа. Токен берётся из переменной META_CAPI_TOKEN
// (её задаёт запускающий файл админки), в репозитории его нет.
import { createHash } from "node:crypto";
import { META_PIXEL_ID } from "@/lib/pixel";
import { BUNDLE_PRICE } from "@/lib/offer";
import { company } from "@/lib/data";

const API = "https://graph.facebook.com/v21.0";
const sha256 = (v: string) => createHash("sha256").update(v).digest("hex");

export type CapiResult = { ok: true } | { ok: false; error: string };

// orderId идёт в event_id: повторная отправка того же заказа не считается второй покупкой.
// Телефон уходит только в виде SHA-256 от цифр с кодом страны. Имя, город и промокод не отправляются.
export async function sendPurchase(order: { id: number; phone: string; qty: number }): Promise<CapiResult> {
  const token = process.env.META_CAPI_TOKEN?.trim();
  if (!token) return { ok: false, error: "Не задан META_CAPI_TOKEN: покупка в Meta не отправлена" };
  const digits = order.phone.replace(/\D/g, "");
  const body: Record<string, unknown> = {
    data: [
      {
        event_name: "Purchase",
        event_time: Math.floor(Date.now() / 1000),
        event_id: String(order.id),
        action_source: "chat",
        event_source_url: `${company.site}/bundle`,
        user_data: { ph: [sha256(digits)], country: [sha256("kz")] },
        custom_data: {
          value: BUNDLE_PRICE * order.qty,
          currency: "KZT",
          content_name: "Комплект: 3 книги + SAPNUM + академия",
          content_type: "product",
          content_ids: ["komplekt-27000"],
          num_items: order.qty,
        },
      },
    ],
  };
  const testCode = process.env.META_CAPI_TEST_CODE?.trim();
  if (testCode) body.test_event_code = testCode;
  try {
    const res = await fetch(`${API}/${META_PIXEL_ID}/events?access_token=${encodeURIComponent(token)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      cache: "no-store",
    });
    if (res.ok) return { ok: true };
    const msg = ((await res.json().catch(() => null)) as { error?: { message?: string } } | null)?.error?.message;
    return { ok: false, error: `Meta не приняла событие: ${msg ?? res.status}` };
  } catch {
    return { ok: false, error: "Нет связи с Meta: покупка не отправлена, повторите кнопкой в списке заказов" };
  }
}
