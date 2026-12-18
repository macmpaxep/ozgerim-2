import type { ReactNode } from "react";
import { TrackedLink } from "@/components/tracked";
import { bookWhatsappUrl } from "@/config/book";

// Главная кнопка страницы: одна и та же везде. Открывает WhatsApp с готовым текстом.
export function BuyButton({ id, children = "Купить в WhatsApp" }: { id?: string; children?: ReactNode }) {
  return (
    <TrackedLink
      id={id}
      event="InitiateCheckout"
      product="tetrad"
      href={bookWhatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="bk-btn"
    >
      {children}
    </TrackedLink>
  );
}
