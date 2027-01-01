import Image from "next/image";
import { Onest, PT_Serif } from "next/font/google";
import { leadsReady } from "@/lib/leads";
import { bookOffer, bookWaUrl, founderFacts, money } from "@/config/book";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { TrackBookView } from "@/components/tracked";
import { ContactTracker } from "./contact-tracker";
import { Bag, Laptop } from "./bag";
import { AdQuestion, AfterWhatsApp, LeadForm, StickyBuy, WaButton } from "./client";
import { tetradTexts, type TetradTexts } from "./texts";
import "./tetrad.css";

const strong = Onest({ subsets: ["latin", "cyrillic", "cyrillic-ext"], weight: ["700"], variable: "--font-tk-strong" });
// Шрифт обложки и страниц самой книги: им набраны только цитаты.
const serif = PT_Serif({ subsets: ["latin", "cyrillic", "cyrillic-ext"], weight: ["400"], style: ["italic"], variable: "--font-tk-serif", preload: false });

// Страница книги: /book (ru) и /kz/book (kk). Тексты в texts.ts, цена и переключатели в config/book.ts.
export function TetradPage({ lang }: { lang: "ru" | "kk" }) {
  const t: TetradTexts = tetradTexts[lang];
  const price = money(bookOffer.price);
  // форма с телефоном видна, только когда на сервере настроен Telegram
  const leads = leadsReady();
  return (
    <div className={`tk-scope ${strong.variable} ${serif.variable}`}>
      <Header lang={lang} action={{ href: bookWaUrl(t.waHello), label: t.nav }} actionClassName="tk-btn tk-btn--header" actionProduct="tetrad" />
      <TrackBookView product="tetrad" />
      <ContactTracker />
      <main id="main" className="tk" lang={lang}>
        <section className="tk-sheet tk-hero">
          <div className="tk-wrap tk-hero__grid">
            <div>
              <h1 className="tk-h1">
                <span>{t.h1[0]}</span> <span>{t.h1[1]}</span>
              </h1>
              <p className="tk-lead">{t.lead}</p>
              <p className="tk-price">{price}</p>
              <p className="tk-ship">{bookOffer.preorder[lang]}</p>
              {bookOffer.bonus ? <p className="tk-bonus">{bookOffer.bonus[lang]}</p> : null}
              <div className="tk-actions">
                <WaButton id="hero-buy" text={t.waHello}>{t.buy}</WaButton>
                <WaButton id="hero-read" kind="ask" text={t.waRead} className="tk-btn tk-btn--line">{t.read}</WaButton>
              </div>
              <p className="tk-small">{t.heroNote}</p>
            </div>
            <div className="tk-hero__photo">
              <Image src={t.cover} width={1024} height={1024} alt={t.coverAlt} priority sizes="(max-width: 860px) 92vw, 500px" />
            </div>
          </div>
        </section>

        <AdQuestion lang={lang} />

        <section className="tk-sheet tk-after-hero">
          <div className="tk-wrap tk-eras">
            {[<Bag key="b" alt={t.bagAlt} />, <Laptop key="l" alt={t.laptopAlt} />].map((pic, i) => (
              <figure key={t.eras[i]}>
                <div className="tk-eras__pic">{pic}</div>
                <figcaption className="tk-h3">{t.eras[i]}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <div className="tk-plaid" aria-hidden="true" />

        <section id="story" className="tk-dark">
          <div className="tk-wrap tk-split tk-split--even">
            <div>
              <h2 className="tk-h2">{t.storyTitle}</h2>
              <p className="tk-text">{t.storyLead}</p>
            </div>
            <div>
              <blockquote className="tk-scene">
                {t.storyQuote.map((l) => (
                  <p key={l}>{l}</p>
                ))}
                <footer>{t.storyFrom}</footer>
              </blockquote>
              <WaButton id="story-read" kind="ask" text={t.waRead}>{t.read}</WaButton>
            </div>
          </div>
        </section>

        <section id="inside" className="tk-sheet">
          <div className="tk-wrap">
            <h2 className="tk-h2">{t.insideTitle}</h2>
            <dl className="tk-toc">
              {t.inside.map(([a, b]) => (
                <div key={a}>
                  <dt>{a}</dt>
                  <dd>{b}</dd>
                </div>
              ))}
            </dl>
            <div id="author" className="tk-who">
              {t.whoText.map((p) => (
                <p key={p} className="tk-text">{p}</p>
              ))}
            </div>
            {founderFacts.length ? (
              <ul className="tk-facts">
                {founderFacts.map((f) => (
                  <li key={f.ru}>{f[lang]}</li>
                ))}
              </ul>
            ) : null}
          </div>
        </section>

        <section id="order" className="tk-dark">
          <div className="tk-wrap tk-split tk-split--even">
            <div>
              <h2 className="tk-h2">{t.orderTitle}</h2>
              <p className="tk-ship">{bookOffer.preorder[lang]}</p>
              {bookOffer.bonus ? <p className="tk-bonus">{bookOffer.bonus[lang]}</p> : null}
              <p className="tk-text">{t.orderText}</p>
              {bookOffer.sapnumGift ? (
                <div className="tk-gift">
                  <h3 className="tk-h3">{t.giftTitle}</h3>
                  <p className="tk-text">{t.giftText}</p>
                </div>
              ) : null}
            </div>
            {leads ? (
              <div className="tk-form">
                <h3 className="tk-h3">{t.leadForm.title}</h3>
                <p className="tk-text">{t.leadForm.text}</p>
                <LeadForm lang={lang} place="order" />
                <WaButton id="order-buy" text={t.waHello} className="tk-own-link">{t.leadForm.own}</WaButton>
              </div>
            ) : (
              <WaButton id="order-buy" text={t.waHello}>{t.buy}</WaButton>
            )}
          </div>
        </section>

        <section id="faq" className="tk-sheet">
          <div className="tk-wrap tk-split">
            <h2 className="tk-h2">{t.faqTitle}</h2>
            <div>
              <div className="tk-qs">
                {t.faq.map(([q, a]) => (
                  <details key={q} className="tk-q">
                    <summary>{q}</summary>
                    <p className="tk-text tk-q__body">{a}</p>
                  </details>
                ))}
              </div>
              <p className="tk-small">{t.charity}</p>
            </div>
          </div>
        </section>
      </main>
      <Footer lang={lang} minimal />
      <StickyBuy lang={lang} />
      {leads ? <AfterWhatsApp lang={lang} /> : null}
    </div>
  );
}
