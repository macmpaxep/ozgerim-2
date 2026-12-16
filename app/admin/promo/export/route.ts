import { cookies } from "next/headers";
import { rpc } from "@/lib/promo-db";
import type { Overview } from "@/components/admin-promo";

// Ячейки, начинающиеся с =, +, -, @, Excel считает формулой — экранируем апострофом.
const cell = (v: unknown) => {
  const s = String(v ?? "");
  return `"${(/^[=+\-@\t]/.test(s) ? `'${s}` : s).replace(/"/g, '""')}"`;
};

export async function GET(request: Request) {
  const token = (await cookies()).get("promo_admin")?.value ?? "";
  const registry = new URL(request.url).searchParams.get("type") === "registry";
  let rows: unknown[][];
  try {
    if (registry) {
      const data = await rpc<[number, string][]>("admin_registry", { p_token: token });
      rows = [["Номер участника", "Последние 4 цифры"], ...data];
    } else {
      const data = await rpc<Overview>("admin_overview", { p_token: token });
      rows = [
        ["Имя", "Телефон", "Город", "Промокод", "Друзей", "Номера"],
        ...data.participants.map((p) => [p.name, p.phone, p.city, p.code, p.friends, p.numbers.join(" ")]),
      ];
    }
  } catch {
    return new Response("Нет доступа", { status: 403 });
  }
  // BOM и «;» — чтобы Excel открыл кириллицу и столбцы без настройки
  const csv = "﻿" + rows.map((r) => r.map(cell).join(";")).join("\r\n");
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${registry ? "reestr" : "uchastniki"}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
