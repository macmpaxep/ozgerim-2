"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import {
  DISCOUNT_PERCENT,
  OFFER_SECONDS,
  PRICE_REGULAR,
  PRICE_SALE,
  formatTenge,
  secondsLeft,
} from "@/lib/offer";

function subscribe(cb: () => void) {
  const id = setInterval(cb, 1000);
  return () => clearInterval(id);
}

// До загрузки показываем полные 4 часа, потом берём реальный остаток этого посетителя.
function useSecondsLeft() {
  return useSyncExternalStore(subscribe, secondsLeft, () => OFFER_SECONDS);
}

const two = (n: number) => String(n).padStart(2, "0");

function clock(s: number) {
  return `${two(Math.floor(s / 3600))}:${two(Math.floor((s % 3600) / 60))}:${two(s % 60)}`;
}

const text = {
  ru: { label: "Скидка закончится через", sale: "скидка" },
  kk: { label: "Жеңілдік аяқталғанға дейін", sale: "жеңілдік" },
};

// Цена со скидкой, старая цена и таймер. После окончания таймера возвращается обычная цена.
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
      <span className="offer__timer" role="timer" aria-label={`${t.label} ${clock(left)}`}>
        {t.label} <b>{clock(left)}</b>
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
