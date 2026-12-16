import type { Metadata } from "next";
import { cookies, headers } from "next/headers";
import { notFound } from "next/navigation";
import { AdminLogin, AdminPanel, CounterPanel } from "@/components/admin-promo";
import { publicStats, rpc } from "@/lib/promo-db";
import { overview } from "@/lib/promo-local";
import { isLocalAdmin } from "@/lib/promo-mode";

export const metadata: Metadata = { title: "Админка розыгрыша", robots: { index: false, follow: false } };

export default async function AdminPage() {
  let content;
  if (isLocalAdmin()) {
    // защита от подмены адреса: открываем только как localhost
    const host = (await headers()).get("host") ?? "";
    if (!/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host)) notFound();
    content = <AdminPanel data={await overview()} />;
  } else {
    const token = (await cookies()).get("promo_admin")?.value;
    let sold: number | null = null;
    if (token) {
      try {
        await rpc("admin_overview", { p_token: token });
        sold = (await publicStats())?.sold ?? 0;
      } catch (e) {
        if ((e as Error).message !== "NO_ADMIN") throw e;
      }
    }
    content = sold === null ? <AdminLogin /> : <CounterPanel sold={sold} />;
  }
  return (
    <main id="main" className="admin">
      <h1 className="h2">Розыгрыш: админка</h1>
      {content}
    </main>
  );
}
