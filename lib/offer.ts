import { bookEndsAtMs, bookOffer } from "@/config/book";

// Новогодняя акция на книги: 6 000 ₸ вместо 10 000 ₸ до 31 декабря 2026, 23:59:59 по времени Казахстана (UTC+5).
// Дата одна для всех посетителей. После неё сайт сам показывает обычную цену.
export const PRICE_REGULAR = 10000;
export const PRICE_SALE = 6000;
export const DISCOUNT_PERCENT = Math.round((1 - PRICE_SALE / PRICE_REGULAR) * 100); // 40
// «Тетрадь в клетку» отдельно: цена, старая цена и срок акции задаются в config/book.ts.
export const TETRAD_PRICE_REGULAR = bookOffer.oldPrice;
export const TETRAD_PRICE_SALE = bookOffer.price;
// Комплект: три книги, год размещения компании на SAPNUM и год в академии SAPNUM. Один вариант, без тарифов.
export const BUNDLE_PRICE = 27000;
export const BUNDLE_SEPARATE_FROM = 600000;
export const PROMO_END = Date.parse("2026-12-31T23:59:59+05:00");

// Сколько секунд осталось до конца акции (0 и меньше — акция закончилась).
export function secondsLeft(): number {
  return Math.floor((PROMO_END - Date.now()) / 1000);
}

// Цена комплекта — уходит в события Meta Pixel.
export function currentPrice(): number {
  return BUNDLE_PRICE;
}

// Цена «Тетради в клетку» отдельно — уходит в события Meta Pixel на /book.
export function tetradPrice(): number {
  return Date.now() < bookEndsAtMs ? TETRAD_PRICE_SALE : TETRAD_PRICE_REGULAR;
}

export function formatTenge(n: number): string {
  return `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} ₸`;
}
