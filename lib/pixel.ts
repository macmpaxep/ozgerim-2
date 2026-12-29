// Meta Pixel: набор данных «xread — Тетрадь в клетку» (рекламный аккаунт 528039634416858).
export const META_PIXEL_ID = "1846697113191453";

import { bookOffer } from "@/config/book";
import { isTestMode } from "./test-mode";
import { currentPrice, tetradPrice } from "./offer";

// Один и тот же набор параметров для ViewContent, InitiateCheckout и серверного Purchase.
// Личных данных здесь нет.
export function bookValue() {
  return {
    value: currentPrice(),
    currency: "KZT",
    content_name: "Комплект: 3 книги + SAPNUM + академия",
    content_type: "product",
    content_ids: ["komplekt-27000"],
    num_items: 1,
  } as const;
}

// Параметры для «Тетради в клетку» отдельно (страница /book).
export function tetradValue() {
  return {
    value: tetradPrice(),
    currency: "KZT",
    content_name: bookOffer.pixelName,
    content_type: "product",
    content_ids: [bookOffer.pixelId],
    num_items: 1,
  } as const;
}

type FbqParams = Record<string, string | number | boolean | readonly string[]>;

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

// Отправляет событие в Meta. Если пиксель ещё не успел подгрузиться (событие при открытии
// страницы срабатывает раньше скрипта), пробуем ещё несколько раз в течение ~6 секунд.
// Если пиксель так и не появился (блокировщик рекламы и т.п.), просто ничего не делаем.
export function track(event: string, params?: FbqParams, attempt = 0) {
  if (typeof window === "undefined" || isTestMode()) return;
  if (typeof window.fbq !== "function") {
    if (attempt < 20) setTimeout(() => track(event, params, attempt + 1), 300);
    return;
  }
  try {
    if (params) window.fbq("track", event, { ...params });
    else window.fbq("track", event);
  } catch {
    /* молча игнорируем: аналитика не должна ломать страницу */
  }
}
