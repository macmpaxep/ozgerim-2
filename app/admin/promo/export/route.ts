import { overview, registry } from "@/lib/promo-local";
import { isLocalAdmin } from "@/lib/promo-mode";

// Ячейки, начинающиеся с =, +, -, @, Excel считает формулой — экранируем апострофом.
const cell = (v: unknown) => {
  const s = String(v ?? "");
  return `"${(/^[=+\-@\t]/.test(s) ? `'${s}` : s).replace(/"/g, '""')}"`;
};

export async function GET(request: Request) {
  const host = request.headers.get("host") ?? "";
  if (!isLocalAdmin() || !/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host)) return new Response("Не найдено", { status: 404 });

  const isRegistry = new URL(request.url).searchParams.get("type") === "registry";
  const rows: unknown[][] = isRegistry
    ? [["Номер участника", "Последние 4 цифры"], ...(await registry())]
    : [
        ["Имя", "Телефон", "Город", "Промокод", "Друзей", "Номера"],
        ...(await overview()).participants.map((p) => [p.name, p.phone, p.city, p.code, p.friends, p.numbers.join(" ")]),
      ];
  // BOM и «;» — чтобы Excel открыл кириллицу и столбцы без настройки
  const csv = "﻿" + rows.map((r) => r.map(cell).join(";")).join("\r\n");
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${isRegistry ? "reestr" : "uchastniki"}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
