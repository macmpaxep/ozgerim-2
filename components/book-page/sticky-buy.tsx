"use client";

import { useEffect, useState } from "react";
import { TrackedLink } from "@/components/tracked";
import { bookWhatsappUrl } from "@/config/book";

// Липкая кнопка на телефоне. Показывается, когда ни главная, ни финальная кнопки не видны,
// чтобы не закрывать первый экран.
export function StickyBuy() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const els = ["hero-buy", "final-buy"].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const visible = new Set<string>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target.id);
        else visible.delete(e.target.id);
      }
      setShow(visible.size === 0);
    });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  if (!show) return null;
  return (
    <TrackedLink event="InitiateCheckout" product="tetrad" href={bookWhatsappUrl} target="_blank" rel="noopener noreferrer" className="bk-btn bk-sticky">
      Купить в WhatsApp
    </TrackedLink>
  );
}
