"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import {
  DISCOUNT_PERCENT,
  PRICE_REGULAR,
  PRICE_SALE,
  formatTenge,
  secondsLeft,
} from "@/lib/offer";

function subscribe(cb: () => void) {
  const id = setInterval(cb, 1000);
  return () => clearInterval(id);
}

// На сервере время неизвестно (страница может быть собрана заранее), поэтому до загрузки
// показываем цену акции без цифр таймера, а в браузере берём реальный остаток до 31 декабря.
const UNKNOWN = Number.POSITIVE_INFINITY;
function useSecondsLeft() {
  return useSyncExternalStore(subscribe, secondsLeft, () => UNKNOWN);
}

const two = (n: number) => String(n).padStart(2, "0");

function clock(s: number, day: string) {
  if (!Number.isFinite(s)) return "—";
  const d = Math.floor(s / 86400);
  const hms = `${two(Math.floor((s % 86400) / 3600))}:${two(Math.floor((s % 3600) / 60))}:${two(s % 60)}`;
  return d > 0 ? `${d} ${day} ${hms}` : hms;
}

const text = {
  ru: { label: "Новогодняя скидка до 31 декабря, осталось", sale: "скидка", day: "д." },
  kk: { label: "Жаңажылдық жеңілдік 31 желтоқсанға дейін, қалды", sale: "жеңілдік", day: "күн" },
};

// Цена со скидкой, старая цена и отсчёт до 31 декабря. После этой даты показывается только обычная цена.
export function OfferPrice({ lang = "ru", suffix }: { lang?: "ru" | "kk"; suffix?: ReactNode }) {
  const left = useSecondsLeft();
  const t = text[lang];
  if (left <= 0) {
    return (
      <>
        {formatTenge(PRICE_REGULAR)} {suffix}
      </>
    );
  }
  return (
    <>
      <span className="offer__row">
        <span className="offer__new">{formatTenge(PRICE_SALE)}</span>
        <s className="offer__old">{formatTenge(PRICE_REGULAR)}</s>
        <span className="offer__badge">−{DISCOUNT_PERCENT}%</span>
      </span>
      <span className="offer__timer" role="timer" aria-label={`${t.label} ${clock(left, t.day)}`}>
        {t.label} <b>{clock(left, t.day)}</b>
      </span>
      {suffix}
    </>
  );
}

// Короткая цена для списков и подписей.
export function OfferInline() {
  const left = useSecondsLeft();
  if (left <= 0) return <>{formatTenge(PRICE_REGULAR)}</>;
  return (
    <>
      <b>{formatTenge(PRICE_SALE)}</b> <s className="offer__old">{formatTenge(PRICE_REGULAR)}</s>
    </>
  );
}
