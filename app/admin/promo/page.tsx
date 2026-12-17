import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { AdminPanel } from "@/components/admin-promo";
import { overview } from "@/lib/promo-local";
import { isLocalAdmin } from "@/lib/promo-mode";

export const metadata: Metadata = { title: "Админка розыгрыша", robots: { index: false, follow: false } };

export default async function AdminPage() {
  // Учёт участников идёт только на Mac владельца. На хостинге раздела нет.
  if (!isLocalAdmin()) notFound();
  // защита от подмены адреса: открываем только как localhost
  const host = (await headers()).get("host") ?? "";
  if (!/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host)) notFound();
  const content = <AdminPanel data={await overview()} />;
  return (
    <main id="main" className="admin">
      <h1 className="h2">Розыгрыш: админка</h1>
      {content}
    </main>
  );
}
