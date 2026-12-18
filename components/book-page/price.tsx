"use client";

import { useSyncExternalStore } from "react";
import { bookDiscountPercent, bookEndsAtMs, bookOffer, money } from "@/config/book";

const subscribe = (cb: () => void) => {
  const id = setInterval(cb, 1000);
  return () => clearInterval(id);
};
const secondsLeft = () => Math.floor((bookEndsAtMs - Date.now()) / 1000);
// на сервере время неизвестно: показываем цену акции без цифр таймера
const UNKNOWN = Number.POSITIVE_INFINITY;

const dateLabel = new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "long", timeZone: "Asia/Almaty" }).format(bookEndsAtMs);
const two = (n: number) => String(n).padStart(2, "0");

function clock(s: number) {
  const d = Math.floor(s / 86400);
  const hms = `${two(Math.floor((s % 86400) / 3600))}:${two(Math.floor((s % 3600) / 60))}:${two(s % 60)}`;
  return d > 0 ? `${d} д. ${hms}` : hms;
}

// Цена, старая цена, скидка и таймер. Когда срок вышел, остаётся только обычная цена, таймер скрыт.
export function BookPrice({ align = "start" }: { align?: "start" | "center" }) {
  const left = useSyncExternalStore(subscribe, secondsLeft, () => UNKNOWN);
  const cls = `bk-price${align === "center" ? " bk-price--center" : ""}`;

  if (left <= 0) {
    return (
      <div className={cls}>
        <div className="bk-price__row">
          <span className="bk-price__now">{money(bookOffer.oldPrice)}</span>
        </div>
      </div>
    );
  }

  return (
    <div className={cls}>
      <div className="bk-price__row">
        <span className="bk-price__now">{money(bookOffer.price)}</span>
        <s className="bk-price__old">{money(bookOffer.oldPrice)}</s>
        <span className="bk-price__badge">−{bookDiscountPercent}%</span>
      </div>
      <p className="bk-timer" role="timer">
        до {dateLabel}
        {" · осталось "}
        <b className="bk-timer__clock">
          {Number.isFinite(left) ? clock(left) : <span aria-hidden style={{ visibility: "hidden" }}>00 д. 00:00:00</span>}
        </b>
      </p>
    </div>
  );
}
