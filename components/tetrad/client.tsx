"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import { TrackedLink } from "@/components/tracked";
import { bookWaUrl } from "@/config/book";
import { tetradValue, track } from "@/lib/pixel";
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

// Реклама ведёт на ?q=<id>: показываем под первым экраном тот вопрос, который человек увидел в объявлении.
export function AdQuestion({ lang }: { lang: Lang }) {
  const t = tetradTexts[lang];
  const id = useSyncExternalStore(noSubscribe, () => new URLSearchParams(window.location.search).get("q"), () => null);
  const x = t.questions.find((q) => q.id === id);
  if (!x) return null;
  return (
    <section id="question" className="tk-sheet tk-ad">
      <div className="tk-wrap">
        <h2 className="tk-h2">{x.q}</h2>
        {x.note ? (
          <blockquote className="tk-note">
            <p>{x.note}</p>
            <footer>{x.from}</footer>
          </blockquote>
        ) : null}
        <p className="tk-text">{x.text}</p>
      </div>
    </section>
  );
}
const noSubscribe = () => () => {};

// Липкая кнопка на телефоне. Прячется, пока на экране есть другая главная кнопка.
export function StickyBuy({ lang }: { lang: Lang }) {
  const t = tetradTexts[lang];
  const [show, setShow] = useState(false);
  useEffect(() => {
    const els = ["hero-buy", "story-read", "order"].map((id) => document.getElementById(id)).filter((e) => e !== null);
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

type LeadError = keyof (typeof tetradTexts)["ru"]["leadForm"]["errors"];

// Заявка «имя + телефон»: уходит владельцу в Telegram через /api/lead, на сайте не хранится.
export function LeadForm({ lang, place }: { lang: Lang; place: "order" | "after" }) {
  const t = tetradTexts[lang].leadForm;
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState<LeadError | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const website = new FormData(e.currentTarget).get("website");
    if (name.trim().length < 2) return setError("name");
    if (phone.replace(/\D/g, "").length < 10) return setError("phone");
    setStatus("sending");
    setError(null);
    try {
      const ad = new URLSearchParams(window.location.search).get("utm_content") ?? "";
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ site: "book", name, phone, website, lang, place, ad }),
      });
      if (!res.ok) {
        const code = ((await res.json().catch(() => null)) as { error?: string } | null)?.error;
        setError(code && code in t.errors ? (code as LeadError) : "send");
        setStatus("idle");
        return;
      }
      // в Meta уходит только факт заявки, без имени и телефона
      if (!website) track("Lead", tetradValue());
      setStatus("done");
    } catch {
      setError("send");
      setStatus("idle");
    }
  }

  if (status === "done") return <p role="status" className="tk-h3">{t.done}</p>;
  return (
    <form className="tk-lead-form" onSubmit={onSubmit} noValidate>
      <label>
        <span>{t.name}</span>
        <input type="text" name="name" autoComplete="given-name" maxLength={80} value={name} onChange={(e) => setName(e.target.value)} aria-invalid={error === "name"} />
      </label>
      <label>
        <span>{t.phone}</span>
        <input type="tel" name="phone" inputMode="tel" autoComplete="tel" placeholder="+7 7__ ___ __ __" maxLength={40} value={phone} onChange={(e) => setPhone(e.target.value)} aria-invalid={error === "phone"} />
      </label>
      {/* ловушка для ботов: людям не видна */}
      <div className="form__trap" aria-hidden="true">
        <input name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div role="alert">{error ? <p className="tk-error">{t.errors[error]}</p> : null}</div>
      <button type="submit" className="tk-btn" disabled={status === "sending"}>{status === "sending" ? t.sending : t.send}</button>
      {error === "send" || error === "limit" ? (
        <WaButton text={t.wa(name.trim(), phone.trim())} className="tk-btn tk-btn--line">{t.own}</WaButton>
      ) : null}
      <p className="tk-small">{t.consent}</p>
    </form>
  );
}

const PRESSED = "tk_wa";

// Нажатие на WhatsApp ещё не сообщение: во встроенном браузере Instagram приложение может не открыться.
// Если человек остался на странице или вернулся на неё, один раз за визит предлагаем оставить номер.
export function AfterWhatsApp({ lang }: { lang: Lang }) {
  const t = tetradTexts[lang].leadForm;
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    let mem: string | null = null;
    const get = () => { try { return sessionStorage.getItem(PRESSED); } catch { return mem; } };
    const set = (v: string) => { mem = v; try { sessionStorage.setItem(PRESSED, v); } catch { /* хранилище закрыто */ } };
    let timer = 0;
    const later = (ms: number) => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (document.visibilityState !== "visible" || get() !== "pressed" || ref.current?.open) return;
        set("shown");
        ref.current?.showModal();
      }, ms);
    };
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('a[href*="wa.me"]');
      if (!a || ref.current?.contains(a) || get() === "shown") return;
      set("pressed");
      later(3500);
    };
    const back = () => { if (document.visibilityState === "visible" && get() === "pressed") later(600); };
    back();
    document.addEventListener("click", onClick, true);
    document.addEventListener("visibilitychange", back);
    window.addEventListener("pageshow", back);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("visibilitychange", back);
      window.removeEventListener("pageshow", back);
    };
  }, []);
  return (
    <dialog ref={ref} className="tk-dialog" aria-labelledby="tk-after">
      <h2 id="tk-after" className="tk-h3">{t.afterTitle}</h2>
      <p className="tk-text">{t.afterText}</p>
      <LeadForm lang={lang} place="after" />
      <button type="button" className="tk-close" onClick={() => ref.current?.close()}>{t.close}</button>
    </dialog>
  );
}
