"use client";

import { useEffect } from "react";
import { tetradValue, track } from "@/lib/pixel";

// Запасной учёт: любая другая ссылка на WhatsApp на странице (например, номер в подвале),
// у которой нет своего учёта, тоже отправляет Contact.
export function ContactTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('a[href*="wa.me"]') as HTMLAnchorElement | null;
      if (!a || a.dataset.tracked === "1") return;
      track("Contact", tetradValue());
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
