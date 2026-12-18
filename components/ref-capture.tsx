"use client";

import { useEffect } from "react";

const readRef = () => document.cookie.match(/(?:^|; )ref=([A-Z0-9]{6})/)?.[1];

// Запоминает промокод из ссылки ozgerim.com/?ref=КОД на 30 дней и дописывает его в заказ в WhatsApp.
export function RefCapture() {
  useEffect(() => {
    const code = new URLSearchParams(location.search).get("ref")?.toUpperCase();
    if (code && /^[A-Z0-9]{6}$/.test(code)) {
      document.cookie = `ref=${code}; max-age=${30 * 24 * 3600}; path=/; samesite=lax`;
      // с главной ведём друга сразу к книге
      if (location.pathname === "/") location.replace("/bundle");
    }

    const addCode = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('a[href^="https://wa.me/77753928056?text="]') as HTMLAnchorElement | null;
      const saved = readRef();
      if (!a || !saved) return;
      const url = new URL(a.href);
      const text = url.searchParams.get("text") ?? "";
      if (!/книг|комплект|кітап|кітаб|топтама/i.test(text) || text.includes(saved)) return;
      a.href = `https://wa.me/77753928056?text=${encodeURIComponent(`${text}\nПромокод друга: ${saved}`)}`;
    };
    document.addEventListener("click", addCode, true);
    return () => document.removeEventListener("click", addCode, true);
  }, []);
  return null;
}
