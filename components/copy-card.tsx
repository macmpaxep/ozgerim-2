"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { BOOK_VALUE, track } from "@/lib/pixel";

async function writeClipboard(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const t = document.createElement("textarea");
    t.value = text;
    t.setAttribute("readonly", "");
    t.style.position = "fixed";
    t.style.opacity = "0";
    document.body.appendChild(t);
    t.select();
    try {
      document.execCommand("copy");
    } catch {
      /* ничего: текст виден, его можно выделить вручную */
    }
    t.remove();
  }
}

export function CopyCard({ card, holder, lang = "ru" }: { card: string; holder: string; lang?: "ru" | "kk" }) {
  const t =
    lang === "kk"
      ? { label: "Аударымға арналған карта нөмірі", done: "Көшірілді", copyNum: "Нөмірді көшіру", holder: "Алушы", copyName: "Алушының атын көшіру", copy: "Көшіру" }
      : { label: "Номер карты для перевода", done: "Скопировано", copyNum: "Скопировать номер", holder: "Получатель", copyName: "Скопировать имя получателя", copy: "Копировать" };
  const [copied, setCopied] = useState<"card" | "holder" | null>(null);
  const spaced = card.replace(/(\d{4})(?=\d)/g, "$1 ");

  async function copy(kind: "card" | "holder", text: string) {
    await writeClipboard(text);
    // Скопировал номер карты = собирается платить. На это событие учится реклама.
    if (kind === "card") track("InitiateCheckout", { ...BOOK_VALUE, content_name: "Тетрадь в клетку" });
    setCopied(kind);
    setTimeout(() => setCopied((c) => (c === kind ? null : c)), 2000);
  }

  return (
    <div className="paycard">
      <p className="small">{t.label}</p>
      <p className="paycard__num">{spaced}</p>
      <button type="button" className="paycard__copy" onClick={() => copy("card", card)}>
        {copied === "card" ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
        {copied === "card" ? t.done : t.copyNum}
      </button>

      <p className="small paycard__label">{t.holder}</p>
      <div className="paycard__row">
        <p className="paycard__holder">{holder}</p>
        <button
          type="button"
          className="paycard__copy paycard__copy--ghost"
          onClick={() => copy("holder", holder)}
          aria-label={t.copyName}
        >
          {copied === "holder" ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
          {copied === "holder" ? t.done : t.copy}
        </button>
      </div>

      <span className="visually-hidden" role="status" aria-live="polite">
        {copied ? t.done : ""}
      </span>
    </div>
  );
}
