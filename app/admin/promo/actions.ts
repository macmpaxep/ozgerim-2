"use server";

import { revalidatePath } from "next/cache";
import * as local from "@/lib/promo-local";
import { sendPurchase } from "@/lib/meta-capi";
import { isLocalAdmin } from "@/lib/promo-mode";

export type Result = { error?: string; ok?: boolean; numbers?: number[]; phone?: string; code?: string; order?: { id: number; qty: number }; meta?: string };

const str = (f: FormData, k: string) => String(f.get(k) ?? "").slice(0, 120);

// Оплата подтверждена: отправляем Purchase в Meta (один раз на заказ) и отмечаем это в заказе.
async function withMeta(r: Result): Promise<Result> {
  const order = r.order!;
  const sent = await sendPurchase({ id: order.id, qty: order.qty, phone: r.phone ?? "" });
  if (sent.ok) {
    await local.markCapiSent(order.id);
    return { ...r, meta: "Покупка отправлена в Meta." };
  }
  return { ...r, meta: sent.error };
}

// Заказы и участники — только в админке на Mac.
export async function adminAction(_: Result, form: FormData): Promise<Result> {
  if (!isLocalAdmin()) return { error: "Заказы ведутся только в админке на Mac" };
  const id = Number(form.get("id"));
  const calls: Record<string, () => Promise<Result>> = {
    add: () => local.addOrder({
      name: str(form, "name"), phone: str(form, "phone"), city: str(form, "city"),
      qty: Math.trunc(Number(form.get("qty"))) || 0, ref: str(form, "ref"), paid: form.get("paid") === "on",
    }),
    confirm: () => local.confirmOrder(id),
    refund: () => local.refundOrder(id),
    // повторная отправка покупки в Meta, если при подтверждении не было связи
    capi: async () => {
      const o = await local.paidOrderForCapi(id);
      if (!o) return { error: "Заказ не найден или не оплачен" };
      return withMeta({ ok: true, order: { id: o.id, qty: o.qty }, phone: o.phone });
    },
    registry: () => local.makeRegistry(),
  };
  const call = calls[str(form, "action")];
  if (!call) return { error: "Неизвестное действие" };
  try {
    const r = await call();
    revalidatePath("/admin/promo");
    return r.ok && r.order ? await withMeta(r) : r;
  } catch {
    return { error: "Не удалось прочитать или записать файл ~/OzgerimData/promo.json" };
  }
}
