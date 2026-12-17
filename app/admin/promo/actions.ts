"use server";

import { revalidatePath } from "next/cache";
import * as local from "@/lib/promo-local";
import { isLocalAdmin } from "@/lib/promo-mode";

export type Result = { error?: string; ok?: boolean; numbers?: number[]; phone?: string; code?: string };

const str = (f: FormData, k: string) => String(f.get(k) ?? "").slice(0, 120);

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
    registry: () => local.makeRegistry(),
  };
  const call = calls[str(form, "action")];
  if (!call) return { error: "Неизвестное действие" };
  try {
    const r = await call();
    revalidatePath("/admin/promo");
    return r;
  } catch {
    return { error: "Не удалось прочитать или записать файл ~/OzgerimData/promo.json" };
  }
}
