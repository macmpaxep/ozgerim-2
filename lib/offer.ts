// Скидка на книги: 6 000 ₸ вместо 9 900 ₸ в течение 4 часов с первого визита на страницу книги.
export const PRICE_REGULAR = 9900;
export const PRICE_SALE = 6000;
export const DISCOUNT_PERCENT = Math.round((1 - PRICE_SALE / PRICE_REGULAR) * 100); // 39
export const OFFER_SECONDS = 4 * 60 * 60;

const KEY = "ozgerim-book-offer-start";
let memoryStart: number | null = null;

function startedAt(): number {
  if (memoryStart !== null) return memoryStart;
  let start = 0;
  try {
    const saved = Number(window.localStorage.getItem(KEY));
    if (saved > 0 && saved <= Date.now()) start = saved;
    else {
      start = Date.now();
      window.localStorage.setItem(KEY, String(start));
    }
  } catch {
    start = Date.now();
  }
  memoryStart = start;
  return start;
}

// Сколько секунд скидки осталось у этого посетителя (0 и меньше — скидка закончилась).
export function secondsLeft(): number {
  return OFFER_SECONDS - Math.floor((Date.now() - startedAt()) / 1000);
}

export function currentPrice(): number {
  return secondsLeft() > 0 ? PRICE_SALE : PRICE_REGULAR;
}

export function formatTenge(n: number): string {
  return `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} ₸`;
}
