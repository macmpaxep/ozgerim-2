"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { rpc } from "@/lib/promo-db";

export type Result = { error?: string; ok?: boolean; login_code?: string; phone?: string; numbers?: number[] };

const token = async () => (await cookies()).get("promo_admin")?.value ?? "";
const str = (f: FormData, k: string) => String(f.get(k) ?? "").slice(0, 120);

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

// Все действия админки: право проверяет сама база по токену.
export async function adminAction(_: Result, form: FormData): Promise<Result> {
  const t = await token();
  const id = Number(form.get("id"));
  const calls: Record<string, () => [string, Record<string, unknown>]> = {
    add: () => ["admin_add_order", {
      p_name: str(form, "name"), p_phone: str(form, "phone"), p_city: str(form, "city"),
      p_qty: Math.trunc(Number(form.get("qty"))) || 0, p_ref_code: str(form, "ref"), p_paid: form.get("paid") === "on",
    }],
    confirm: () => ["admin_confirm", { p_order: id }],
    refund: () => ["admin_refund", { p_order: id }],
    code: () => ["admin_new_code", { p_participant: id }],
    sold: () => ["admin_set_sold", { p_sold: Math.trunc(Number(form.get("sold"))) }],
    registry: () => ["admin_make_registry", {}],
    publish: () => ["admin_publish_registry", { p_public: form.get("public") === "1" }],
  };
  const call = calls[str(form, "action")]?.();
  if (!call) return { error: "Неизвестное действие" };
  try {
    const r = await rpc<Result>(call[0], { p_token: t, ...call[1] });
    revalidatePath("/admin/promo");
    revalidatePath("/promo");
    revalidatePath("/kz/promo");
    return r;
  } catch (e) {
    if ((e as Error).message === "NO_ADMIN") return { error: "Сессия закончилась, войдите заново" };
    return { error: "База не ответила, попробуйте ещё раз" };
  }
}
