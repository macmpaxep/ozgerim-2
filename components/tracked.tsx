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
        track(event, withValue ? { ...bookValue(), content_name: "Тетрадь в клетку" } : undefined);
        onClick?.(e);
      }}
    />
  );
}

// Отправляет ViewContent при открытии страницы книги.
export function TrackBookView() {
  useEffect(() => {
    track("ViewContent", {
      ...bookValue(),
      content_name: "Тетрадь в клетку",
      content_type: "product",
      content_ids: ["tetrad-v-kletku"],
    });
  }, []);
  return null;
}
