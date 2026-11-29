// Meta Pixel: набор данных «xread — Тетрадь в клетку» (рекламный аккаунт 528039634416858).
export const META_PIXEL_ID = "1846697113191453";

// Книга продаётся за 9 900 ₸ — это значение уходит в события как ценность конверсии.
export const BOOK_VALUE = { value: 9900, currency: "KZT" } as const;

type FbqParams = Record<string, string | number | boolean | string[]>;

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

// Отправляет событие в Meta. Если пиксель не загрузился (блокировщик рекламы и т.п.),
// просто ничего не делает — сайт работает как раньше.
export function track(event: string, params?: FbqParams) {
  if (typeof window === "undefined" || typeof window.fbq !== "function") return;
  try {
    if (params) window.fbq("track", event, params);
    else window.fbq("track", event);
  } catch {
    /* молча игнорируем: аналитика не должна ломать страницу */
  }
}
