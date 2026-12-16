"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { rpc } from "@/lib/promo-db";
import * as local from "@/lib/promo-local";
import { isLocalAdmin } from "@/lib/promo-mode";

export type Result = { error?: string; ok?: boolean; numbers?: number[]; phone?: string; code?: string };

const token = async () => (await cookies()).get("promo_admin")?.value ?? "";
const str = (f: FormData, k: string) => String(f.get(k) ?? "").slice(0, 120);

// Вход и счётчик — для админки на сайте (там нет никаких данных покупателей).
export async function adminLogin(_: Result, form: FormData): Promise<Result> {
  const r = await rpc<{ token?: string; error?: string }>("admin_login", { p_password: str(form, "password") });
  if (!r.token) return { error: r.error ?? "Не удалось войти" };
  (await cookies()).set("promo_admin", r.token, {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    maxAge: 12 * 3600,
    path: "/admin",
  });
  redirect("/admin/promo");
}

export async function adminLogout() {
  const jar = await cookies();
  await rpc("end_session", { p_token: await token() });
  jar.delete({ name: "promo_admin", path: "/admin" });
  redirect("/admin/promo");
}

export async function setSold(_: Result, form: FormData): Promise<Result> {
  try {
    const r = await rpc<Result>("admin_set_sold", { p_token: await token(), p_sold: Math.trunc(Number(form.get("sold"))) });
    revalidatePath("/admin/promo");
    revalidatePath("/promo");
    revalidatePath("/kz/promo");
    return r;
  } catch (e) {
    if ((e as Error).message === "NO_ADMIN") return { error: "Сессия закончилась, войдите заново" };
    return { error: "База не ответила, попробуйте ещё раз" };
  }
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
