"use client";

import { useState } from "react";
import { track } from "@/lib/pixel";

const text = {
  ru: {
    title: "Оставьте заявку",
    lead: "Мы сами напишем вам в WhatsApp или позвоним и поможем оформить комплект.",
    kit: "В комплекте три книги, год в академии и страница вашей компании на SAPNUM, площадке, где предприниматели ищут партнёров, заказчиков и инвесторов.",
    name: "Как к вам обращаться?",
    phone: "Номер телефона",
    send: "Отправить заявку",
    sending: "Отправляем…",
    consent: "Нажимая кнопку, вы соглашаетесь на обработку имени и телефона, чтобы мы связались с вами по заявке.",
    done: "Заявка отправлена",
    doneText: "Спасибо! Мы свяжемся с вами по указанному номеру.",
    wa: "Написать в WhatsApp",
    waText: (n: string, p: string) => `Здравствуйте! Хочу оставить заявку на комплект за 27 000 ₸. Меня зовут ${n}, телефон ${p}`,
    errors: {
      name: "Напишите, как к вам обращаться.",
      phone: "Проверьте номер телефона.",
      limit: "Слишком много заявок подряд. Попробуйте через 10 минут или напишите нам в WhatsApp.",
      send: "Заявка не отправилась. Напишите нам в WhatsApp, ваши данные уже будут в сообщении.",
    },
  },
  kk: {
    title: "Өтінім қалдырыңыз",
    lead: "Сізге WhatsApp-та өзіміз жазамыз немесе қоңырау шаламыз және топтаманы рәсімдеуге көмектесеміз.",
    kit: "Топтамада үш кітап, академияда бір жыл және SAPNUM-дағы компанияңыздың парақшасы бар. SAPNUM – кәсіпкерлер серіктестерді, тапсырыс берушілерді және инвесторларды іздейтін алаң.",
    name: "Сізге қалай жүгінейік?",
    phone: "Телефон нөмірі",
    send: "Өтінім жіберу",
    sending: "Жіберіп жатырмыз…",
    consent: "Батырманы басу арқылы өтінім бойынша хабарласуымыз үшін атыңыз бен телефоныңызды өңдеуге келісім бересіз.",
    done: "Өтінім жіберілді",
    doneText: "Рақмет! Көрсетілген нөмір бойынша сізге хабарласамыз.",
    wa: "WhatsApp-қа жазу",
    waText: (n: string, p: string) => `Сәлеметсіз бе! 27 000 ₸ топтамаға өтінім қалдырғым келеді. Атым ${n}, телефоным ${p}`,
    errors: {
      name: "Сізге қалай жүгінетінімізді жазыңыз.",
      phone: "Телефон нөмірін тексеріңіз.",
      limit: "Өтінім тым көп жіберілді. 10 минуттан кейін қайталаңыз немесе WhatsApp-қа жазыңыз.",
      send: "Өтінім жіберілмеді. WhatsApp-қа жазыңыз, деректеріңіз хабарламада дайын тұрады.",
    },
  },
};

type ErrorCode = keyof (typeof text)["ru"]["errors"];

// Место формы на странице: приходит в сообщении Telegram вместе с заявкой.
export type LeadPlace = "top" | "grant" | "bottom";

export function LeadForm({ lang, place }: { lang: "ru" | "kk"; place: LeadPlace }) {
  const t = text[lang];
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState<ErrorCode | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const website = new FormData(e.currentTarget).get("website");
    if (name.trim().length < 2) return setError("name");
    if (phone.replace(/\D/g, "").length < 10) return setError("phone");
    setStatus("sending");
    setError(null);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, website, lang, place }),
      });
      if (!res.ok) {
        const code = ((await res.json().catch(() => null)) as { error?: string } | null)?.error;
        setError(code && code in t.errors ? (code as ErrorCode) : "send");
        setStatus("idle");
        return;
      }
      // в Meta уходит только факт заявки, без имени и телефона
      if (!website) track("Lead", { content_name: "Заявка на комплект /promo", content_category: place });
      setStatus("done");
    } catch {
      setError("send");
      setStatus("idle");
    }
  }

  return (
    <div id={`order-${place}`} className="gr-card pr-lead-form">
      {status === "done" ? (
        <div role="status">
          <h3 className="pr-main__title">{t.done}</h3>
          <p className="body">{t.doneText}</p>
        </div>
      ) : (
        <>
          <h3 className="pr-main__title">{t.title}</h3>
          <p className="small">{t.kit}</p>
          <p className="small">{t.lead}</p>
          <form onSubmit={onSubmit} noValidate>
            <label className="field">
              <span>{t.name}</span>
              <input name="name" type="text" autoComplete="given-name" maxLength={80} value={name} onChange={(e) => setName(e.target.value)} aria-invalid={error === "name"} />
            </label>
            <label className="field">
              <span>{t.phone}</span>
              <input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+7 7__ ___ __ __" maxLength={40} value={phone} onChange={(e) => setPhone(e.target.value)} aria-invalid={error === "phone"} />
            </label>
            {/* ловушка для ботов: людям не видна */}
            <div className="form__trap" aria-hidden="true">
              <input name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>
            <button type="submit" className="pr-btn" disabled={status === "sending"}>{status === "sending" ? t.sending : t.send}</button>
          </form>
          <div role="alert">
            {error ? (
              <p className="form__error">
                {t.errors[error]}{" "}
                {error === "send" || error === "limit" ? (
                  <a className="pr-lead-form__wa" href={`https://wa.me/77753928056?text=${encodeURIComponent(t.waText(name.trim(), phone.trim()))}`} target="_blank" rel="noopener noreferrer">{t.wa}</a>
                ) : null}
              </p>
            ) : null}
          </div>
          <p className="small pr-lead-form__consent">{t.consent}</p>
        </>
      )}
    </div>
  );
}
