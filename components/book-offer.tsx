"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { BUNDLE_PRICE, BUNDLE_SEPARATE_FROM, PRICE_REGULAR, PRICE_SALE, formatTenge, secondsLeft } from "@/lib/offer";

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

function prices() {
  return { regular: PRICE_REGULAR, sale: PRICE_SALE, percent: Math.round((1 - PRICE_SALE / PRICE_REGULAR) * 100) };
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

// Цена со скидкой, старая цена и отсчёт до 31 декабря. После этой даты, а также когда скидки нет,
// показывается только обычная цена.
export function OfferPrice({ lang = "ru", suffix }: { lang?: "ru" | "kk"; suffix?: ReactNode }) {
  const { regular, sale, percent } = prices();
  const left = useSecondsLeft();
  const t = text[lang];
  if (left <= 0 || sale >= regular) {
    return (
      <>
        {formatTenge(regular)} {suffix}
      </>
    );
  }
  return (
    <>
      <span className="offer__row">
        <span className="offer__new">{formatTenge(sale)}</span>
        <s className="offer__old">{formatTenge(regular)}</s>
        <span className="offer__badge">−{percent}%</span>
      </span>
      <span className="offer__timer" role="timer" aria-label={`${t.label} ${clock(left, t.day)}`}>
        {t.label} <b>{clock(left, t.day)}</b>
      </span>
      {suffix}
    </>
  );
}

// Короткая цена для списков и подписей. bundle — «Тетрадь в клетку», которая продаётся только в комплекте.
export function OfferInline({ bundle, lang = "ru" }: { bundle?: boolean; lang?: "ru" | "kk" }) {
  const { regular, sale } = prices();
  const left = useSecondsLeft();
  if (bundle) return <>{lang === "kk" ? `топтамада ${formatTenge(BUNDLE_PRICE)}` : `в комплекте за ${formatTenge(BUNDLE_PRICE)}`}</>;
  if (left <= 0 || sale >= regular) return <>{formatTenge(regular)}</>;
  return (
    <>
      <b>{formatTenge(sale)}</b> <s className="offer__old">{formatTenge(regular)}</s>
    </>
  );
}

// Цена комплекта и «по отдельности — от 600 000 ₸». Скидок и таймера нет.
export function BundlePrice({ lang = "ru", suffix }: { lang?: "ru" | "kk"; suffix?: ReactNode }) {
  const separate = lang === "kk" ? `бөлек — ${formatTenge(BUNDLE_SEPARATE_FROM)}-ден бастап` : `по отдельности — от ${formatTenge(BUNDLE_SEPARATE_FROM)}`;
  return (
    <>
      {formatTenge(BUNDLE_PRICE)} <span>· {separate}</span>
      {suffix ? <> {suffix}</> : null}
    </>
  );
}
