import { bookOffer } from "@/config/book";

// Новогодняя акция на книги: 6 000 ₸ вместо 10 000 ₸ до 31 декабря 2026, 23:59:59 по времени Казахстана (UTC+5).
// Дата одна для всех посетителей. После неё сайт сам показывает обычную цену.
export const PRICE_REGULAR = 10000;
export const PRICE_SALE = 6000;
export const DISCOUNT_PERCENT = Math.round((1 - PRICE_SALE / PRICE_REGULAR) * 100); // 40
// «Тетрадь в клетку» отдельно: одна цена без скидки, задаётся в config/book.ts.
export const TETRAD_PRICE = bookOffer.price;
// Комплект: три книги, год размещения компании на SAPNUM и год в академии SAPNUM. Один вариант, без тарифов.
export const BUNDLE_PRICE = 15000;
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
  return TETRAD_PRICE;
}

export function formatTenge(n: number): string {
  return `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} ₸`;
}
