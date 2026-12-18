"use client";

import { useEffect, type AnchorHTMLAttributes } from "react";
import { bookValue, tetradValue, track } from "@/lib/pixel";

type PixelEvent = "Contact" | "Purchase" | "InitiateCheckout" | "Lead";

// Обычная ссылка, которая при клике отправляет событие в Meta Pixel.
export function TrackedLink({
  event,
  withValue = true,
  product = "bundle",
  onClick,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { event: PixelEvent; withValue?: boolean; product?: "bundle" | "tetrad" }) {
  return (
    <a
      {...props}
      data-tracked="1"
      onClick={(e) => {
        track(event, withValue ? (product === "tetrad" ? tetradValue() : bookValue()) : undefined);
        // нажатие «Купить» открывает WhatsApp: это и начало оформления, и обращение
        if (event === "InitiateCheckout") track("Contact", product === "tetrad" ? tetradValue() : undefined);
        onClick?.(e);
      }}
    />
  );
}

// Отправляет ViewContent при открытии страницы: комплекта (/bundle, /promo) или книги (/book).
export function TrackBookView({ product = "bundle" }: { product?: "bundle" | "tetrad" }) {
  useEffect(() => {
    track("ViewContent", product === "tetrad" ? tetradValue() : bookValue());
  }, [product]);
  return null;
}
