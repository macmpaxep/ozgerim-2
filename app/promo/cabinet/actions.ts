"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { rpc } from "@/lib/promo-db";

export async function login(_: { error?: string }, form: FormData): Promise<{ error?: string }> {
  const r = await rpc<{ token?: string; error?: string }>("participant_login", {
    p_phone: String(form.get("phone") ?? "").slice(0, 30),
    p_code: String(form.get("code") ?? "").trim().slice(0, 12),
  });
  if (!r.token) return { error: r.error ?? "Не удалось войти" };
  (await cookies()).set("promo_session", r.token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 30 * 24 * 3600,
    path: "/",
  });
  redirect("/promo/cabinet");
}

export async function logout() {
  const jar = await cookies();
  const token = jar.get("promo_session")?.value;
  if (token) await rpc("end_session", { p_token: token });
  jar.delete("promo_session");
  redirect("/promo/cabinet");
}
