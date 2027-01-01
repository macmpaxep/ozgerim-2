"use client";

import { useEffect, useState, type ReactNode } from "react";
import { TrackedLink } from "@/components/tracked";
import { bookWaUrl } from "@/config/book";
import { tetradTexts } from "./texts";

type Lang = "ru" | "kk";

// Кнопка в WhatsApp. kind="buy" — покупка (InitiateCheckout + Contact), "ask" — вопрос (только Contact).
export function WaButton({ text, kind = "buy", id, className = "tk-btn", children }: { text: string; kind?: "buy" | "ask"; id?: string; className?: string; children: ReactNode }) {
  return (
    <TrackedLink id={id} event={kind === "buy" ? "InitiateCheckout" : "Contact"} product="tetrad" href={bookWaUrl(text)} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </TrackedLink>
  );
}

// Реклама ведёт на ?q=<id>: открываем именно тот вопрос, который человек увидел в объявлении.
export function OpenQuestionFromAd() {
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("q");
    const el = q && /^[a-z]+$/.test(q) ? document.getElementById(`q-${q}`) : null;
    if (!(el instanceof HTMLDetailsElement)) return;
    el.open = true;
    el.dataset.first = "1";
  }, []);
  return null;
}

export function OwnQuestion({ lang }: { lang: Lang }) {
  const t = tetradTexts[lang];
  const [q, setQ] = useState("");
  return (
    <div className="tk-own">
      <label htmlFor="tk-own">{t.ownLabel}</label>
      <input id="tk-own" type="text" value={q} maxLength={200} placeholder={t.ownPlaceholder} onChange={(e) => setQ(e.target.value)} />
      <WaButton kind="ask" text={t.waOwn(q.trim())} className="tk-btn tk-btn--line">{t.ownBtn}</WaButton>
    </div>
  );
}

// Заявка: ничего не отправляет и не хранит на сайте, только собирает текст сообщения.
export function OrderForm({ lang }: { lang: Lang }) {
  const t = tetradTexts[lang];
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [gift, setGift] = useState(false);
  return (
    <div className="tk-form">
      <h3 className="tk-h3">{t.formTitle}</h3>
      <div className="tk-form__row">
        <label>
          <span>{t.formName}</span>
          <input type="text" autoComplete="given-name" maxLength={60} value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <label>
          <span>{t.formCity}</span>
          <input type="text" autoComplete="address-level2" maxLength={60} value={city} onChange={(e) => setCity(e.target.value)} />
        </label>
      </div>
      <fieldset>
        <legend>{t.formWho}</legend>
        {[false, true].map((v) => (
          <label key={String(v)} className="tk-radio">
            <input type="radio" name="tk-who" checked={gift === v} onChange={() => setGift(v)} />
            <span>{v ? t.formGift : t.formMe}</span>
          </label>
        ))}
      </fieldset>
      <WaButton id="order-buy" text={t.waForm(name.trim(), city.trim(), gift)}>{t.formBtn}</WaButton>
      <p className="tk-small">{t.formNote}</p>
    </div>
  );
}

// Липкая кнопка на телефоне. Прячется, пока на экране есть другая кнопка покупки.
export function StickyBuy({ lang }: { lang: Lang }) {
  const t = tetradTexts[lang];
  const [show, setShow] = useState(false);
  useEffect(() => {
    const els = ["hero-buy", "story-buy", "order", "final-buy"].map((id) => document.getElementById(id)).filter((e) => e !== null);
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      setShow(visible.size === 0);
    });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return show ? <WaButton text={t.waHello} className="tk-btn tk-sticky">{t.sticky}</WaButton> : null;
}
