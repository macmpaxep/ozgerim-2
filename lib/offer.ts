// Новогодняя акция на книги: 6 000 ₸ вместо 10 000 ₸ до 31 декабря 2026, 23:59:59 по времени Казахстана (UTC+5).
// Дата одна для всех посетителей. После неё сайт сам показывает обычную цену.
export const PRICE_REGULAR = 10000;
export const PRICE_SALE = 6000;
export const DISCOUNT_PERCENT = Math.round((1 - PRICE_SALE / PRICE_REGULAR) * 100); // 40
// У «Тетради в клетку» своя цена: 15 000 ₸ без скидки. Чтобы вернуть скидку,
// поставьте TETRAD_PRICE_SALE меньше обычной цены.
export const TETRAD_PRICE_REGULAR = 15000;
export const TETRAD_PRICE_SALE: number = 15000;
export const PROMO_END = Date.parse("2026-12-31T23:59:59+05:00");

// Сколько секунд осталось до конца акции (0 и меньше — акция закончилась).
export function secondsLeft(): number {
  return Math.floor((PROMO_END - Date.now()) / 1000);
}

// Цена «Тетради в клетку» — уходит в события Meta Pixel.
export function currentPrice(): number {
  return secondsLeft() > 0 ? TETRAD_PRICE_SALE : TETRAD_PRICE_REGULAR;
}

export function formatTenge(n: number): string {
  return `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} ₸`;
}
