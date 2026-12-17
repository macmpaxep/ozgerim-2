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

  const type = new URL(request.url).searchParams.get("type");
  // Рейтинг приглашений для config/ranking.json: топ-10, имя скрыто («А***»). При равенстве выше тот, кто зарегистрирован раньше.
  if (type === "ranking") {
    const top = (await overview()).participants
      .filter((p) => p.friends > 0)
      .sort((a, b) => b.friends - a.friends || a.id - b.id)
      .slice(0, 10)
      .map((p) => ({ name: `${Array.from(p.name.trim())[0] ?? ""}***`, friends: p.friends }));
    return new Response(JSON.stringify(top, null, 2), {
      headers: { "Content-Type": "application/json; charset=utf-8", "Content-Disposition": 'attachment; filename="ranking.json"', "Cache-Control": "no-store" },
    });
  }
  const isRegistry = type === "registry";
  const rows: unknown[][] = isRegistry
    ? [["ID участника", "Последние 4 цифры"], ...(await registry())]
    : [
        ["Имя", "Телефон", "Город", "Промокод", "Друзей", "ID участника"],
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
