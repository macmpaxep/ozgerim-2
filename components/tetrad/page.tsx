import Image from "next/image";
import { Caveat, Onest } from "next/font/google";
import { leadsReady } from "@/lib/leads";
import { bookOffer, bookWaUrl, founderFacts, money } from "@/config/book";
import { Header } from "@/components/header";
import { TrackBookView } from "@/components/tracked";
import { ContactTracker } from "./contact-tracker";
import { AfterWhatsApp, LeadForm, WaButton } from "./client";
import { tetradTexts, type TetradTexts } from "./texts";
import "./tetrad.css";

const strong = Onest({ subsets: ["latin", "cyrillic", "cyrillic-ext"], weight: ["700"], variable: "--font-tk-strong" });
// почерк: только для строки про ежедневники
const hand = Caveat({ subsets: ["latin", "cyrillic", "cyrillic-ext"], weight: ["700"], variable: "--font-tk-hand" });

// Страница книги: /book (ru) и /kz/book (kk), два экрана телефона. Тексты в texts.ts, цена и переключатели в config/book.ts.
// Старые ссылки рекламы (?q=..., #story) открывают первый экран.
export function TetradPage({ lang }: { lang: "ru" | "kk" }) {
  const t: TetradTexts = tetradTexts[lang];
  // форма с телефоном видна, только когда на сервере настроен Telegram
  const leads = leadsReady();
  const details = bookOffer.sapnumGift ? [...t.faq, t.gift] : t.faq;
  return (
    <div className={`tk-scope ${strong.variable} ${hand.variable}`}>
      <Header lang={lang} action={{ href: bookWaUrl(t.waHello), label: t.nav }} actionClassName="tk-btn tk-btn--header" actionProduct="tetrad" />
      <TrackBookView product="tetrad" />
      <ContactTracker />
      <main id="main" className="tk" lang={lang}>
        <section id="story" className="tk-sheet tk-hero">
          <div className="tk-wrap tk-hero__grid">
            <h1 className="tk-h1">
              <span>{t.h1[0]}</span> <span>{t.h1[1]}</span>
            </h1>
            <p className="tk-creed">
              {t.creed[0]}
              <span className="tk-pen">
                {t.creed[1]}
                <svg viewBox="0 0 100 14" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M2 6C22 2 60 1 98 4M9 12C36 7 66 7 92 9" />
                </svg>
              </span>
              {t.creed[2]}
            </p>
            <div className="tk-hero__photo">
              <Image src={t.cover} width={1024} height={1024} alt={t.coverAlt} priority sizes="(max-width: 860px) 25vw, 500px" />
            </div>
            <div className="tk-offer">
              <p className="tk-name">«{t.title}»</p>
              <p className="tk-price">{money(bookOffer.price)}</p>
            </div>
            <div className="tk-hero__buy">
              {bookOffer.bonus ? <p className="tk-bonus">{bookOffer.bonus[lang]}</p> : null}
              <div className="tk-actions">
                <WaButton id="hero-buy" text={t.waHello}>{t.buy}</WaButton>
                <WaButton id="hero-read" kind="ask" text={t.waRead} className="tk-btn tk-btn--line">{t.read}</WaButton>
              </div>
            </div>
          </div>
        </section>

        <section id="order" className="tk-dark">
          <div className="tk-wrap tk-order">
            <div>
              <h2 className="tk-h2">{t.insideTitle}</h2>
              <ul className="tk-inside">
                <li className="tk-secret"><strong>{t.secret[0]}</strong>{t.secret[1]}</li>
                {t.inside.map((x) => (
                  <li key={x}>{x}</li>
                ))}
                {founderFacts.map((f) => (
                  <li key={f.ru}>{f[lang]}</li>
                ))}
              </ul>
            </div>
            {leads ? (
              <div className="tk-form">
                <h2 className="tk-h3">{t.leadForm.title}</h2>
                <p className="tk-small">{t.leadForm.text}</p>
                <LeadForm lang={lang} place="order" />
              </div>
            ) : (
              <WaButton id="order-buy" text={t.waHello}>{t.buy}</WaButton>
            )}
            <div className="tk-end">
              <details className="tk-more">
                <summary>{t.faqTitle}</summary>
                <dl>
                  {details.map(([q, a]) => (
                    <div key={q}>
                      <dt>{q}</dt>
                      <dd>{a}</dd>
                    </div>
                  ))}
                </dl>
                <p>{t.charity}</p>
              </details>
              <p className="tk-alias">{t.alias} © {new Date().getFullYear()} Özgerim</p>
            </div>
          </div>
        </section>
      </main>
      {leads ? <AfterWhatsApp lang={lang} /> : null}
    </div>
  );
}
