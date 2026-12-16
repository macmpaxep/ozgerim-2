// Доступ к базе розыгрыша (Supabase, проект ozgerim-promo). Используется только на сервере.
// Ключ «publishable» не секретный: таблицы закрыты, работают только функции из supabase/schema.sql.
const URL = "https://kwnqrkwswbbaxtzbffky.supabase.co/rest/v1/rpc";
const KEY = "sb_publishable_WFTUiZOD5PIKxpqr__I9lw_jRZHCMS6";

export async function rpc<T>(fn: string, args: Record<string, unknown> = {}): Promise<T> {
  const res = await fetch(`${URL}/${fn}`, {
    method: "POST",
    headers: { apikey: KEY, "Content-Type": "application/json" },
    body: JSON.stringify(args),
    cache: "no-store",
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(body.includes("NO_ADMIN") ? "NO_ADMIN" : `Supabase ${fn}: ${res.status}`);
  }
  const text = await res.text();
  return (text ? JSON.parse(text) : null) as T;
}

export type Stats = { sold: number; registry_public: boolean; top: { name: string; friends: number }[] };

// Открытые цифры для /promo, обновляются не реже раза в минуту. Если база недоступна, вернёт null.
export async function publicStats(): Promise<Stats | null> {
  try {
    const res = await fetch(`${URL}/public_stats`, { headers: { apikey: KEY }, next: { revalidate: 60 } });
    return res.ok ? ((await res.json()) as Stats) : null;
  } catch {
    return null;
  }
}
