// Meta Pixel: набор данных «xread — Тетрадь в клетку» (рекламный аккаунт 528039634416858).
export const META_PIXEL_ID = "1846697113191453";

import { currentPrice } from "./offer";

// Текущая цена книги (со скидкой или без) уходит в события как ценность конверсии.
export function bookValue() {
  return { value: currentPrice(), currency: "KZT" } as const;
}

type FbqParams = Record<string, string | number | boolean | string[]>;

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

// Отправляет событие в Meta. Если пиксель ещё не успел подгрузиться (событие при открытии
// страницы срабатывает раньше скрипта), пробуем ещё несколько раз в течение ~6 секунд.
// Если пиксель так и не появился (блокировщик рекламы и т.п.), просто ничего не делаем.
export function track(event: string, params?: FbqParams, attempt = 0) {
  if (typeof window === "undefined") return;
  if (typeof window.fbq !== "function") {
    if (attempt < 20) setTimeout(() => track(event, params, attempt + 1), 300);
    return;
  }
  try {
    if (params) window.fbq("track", event, params);
    else window.fbq("track", event);
  } catch {
    /* молча игнорируем: аналитика не должна ломать страницу */
  }
}
