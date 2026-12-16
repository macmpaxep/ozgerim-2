import type { Metadata } from "next";
import { cookies } from "next/headers";
import { AdminLogin, AdminPanel, type Overview } from "@/components/admin-promo";
import { rpc } from "@/lib/promo-db";

export const metadata: Metadata = { title: "Админка розыгрыша", robots: { index: false, follow: false } };

export default async function AdminPage() {
  const token = (await cookies()).get("promo_admin")?.value;
  let data: Overview | null = null;
  if (token) {
    try {
      data = await rpc<Overview>("admin_overview", { p_token: token });
    } catch (e) {
      if ((e as Error).message !== "NO_ADMIN") throw e;
    }
  }
  return (
    <main id="main" className="admin">
      <h1 className="h2">Розыгрыш: админка</h1>
      {data ? <AdminPanel data={data} /> : <AdminLogin />}
    </main>
  );
}
