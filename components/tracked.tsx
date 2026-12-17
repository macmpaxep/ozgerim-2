"use client";

import { useEffect, type AnchorHTMLAttributes } from "react";
import { bookValue, track } from "@/lib/pixel";

type PixelEvent = "Contact" | "Purchase" | "InitiateCheckout" | "Lead";

// Обычная ссылка, которая при клике отправляет событие в Meta Pixel.
export function TrackedLink({
  event,
  withValue = true,
  onClick,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { event: PixelEvent; withValue?: boolean }) {
  return (
    <a
      {...props}
      onClick={(e) => {
        track(event, withValue ? bookValue() : undefined);
        // нажатие «Купить» открывает WhatsApp: это и начало оформления, и обращение
        if (event === "InitiateCheckout") track("Contact");
        onClick?.(e);
      }}
    />
  );
}

// Отправляет ViewContent при открытии страницы комплекта (/book, /promo и их kz-версий).
export function TrackBookView() {
  useEffect(() => {
    track("ViewContent", bookValue());
  }, []);
  return null;
}
