"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { bookValue, track } from "@/lib/pixel";

// Кнопка «Купить» на /bundle и /kz/bundle.
// 1. Повторные нажатия с одного телефона за 7 дней Meta получает как одно: столько же длится учёт клика в рекламе.
// 2. Если человек пришёл с рекламы, в готовое сообщение WhatsApp добавляется код объявления, например «(код К6)».
//    Номер кода совпадает с номером в названии объявления в Ads Manager.

const AD_CODES: Record<string, string> = {
  "120253426040490293": "К1",
  "120253426137090293": "К2",
  "120253426137100293": "К3",
  "120253426137110293": "К4",
  "120253426137120293": "К5",
  "120253426137130293": "К6",
};

const PRESSED_KEY = "oz_bundle_buy";
const AD_KEY = "oz_bundle_ad";
const WEEK = 7 * 24 * 60 * 60 * 1000;

// Метка остаётся на время визита: человек может переключить язык и потерять её из адреса.
function readAd(): string {
  const id = new URLSearchParams(window.location.search).get("utm_content") ?? "";
  try {
    if (/^\d{6,25}$/.test(id)) window.sessionStorage.setItem(AD_KEY, id);
    else return window.sessionStorage.getItem(AD_KEY) ?? "";
  } catch {
    /* хранилище закрыто: берём только из адреса */
  }
  return /^\d{6,25}$/.test(id) ? id : "";
}

// Новое объявление, которого нет в списке, получает последние отличающиеся цифры своего номера.
const adCode = (id: string) => (id ? (AD_CODES[id] ?? `К${id.slice(-7, -4)}`) : "");

function firstPress(): boolean {
  try {
    const last = Number(window.localStorage.getItem(PRESSED_KEY));
    if (last && Date.now() - last < WEEK) return false;
    window.localStorage.setItem(PRESSED_KEY, String(Date.now()));
  } catch {
    /* хранилище закрыто: лучше посчитать нажатие дважды, чем потерять его */
  }
  return true;
}

const subscribe = () => () => {};

export function BundleOrderLink({ href, className, children }: { href: string; className: string; children: ReactNode }) {
  const code = adCode(useSyncExternalStore(subscribe, readAd, () => ""));
  return (
    <a
      href={code ? `${href}${encodeURIComponent(` (код ${code})`)}` : href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      data-tracked="1"
      onClick={() => {
        if (!firstPress()) return;
        track("InitiateCheckout", bookValue());
        track("Contact");
      }}
    >
      {children}
    </a>
  );
}
