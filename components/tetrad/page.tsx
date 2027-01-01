import Image from "next/image";
import { Onest, PT_Serif } from "next/font/google";
import { leadsReady } from "@/lib/leads";
import { bookOffer, bookWaUrl, founderFacts, money } from "@/config/book";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { TrackBookView } from "@/components/tracked";
import { ContactTracker } from "./contact-tracker";
import { Bag, Laptop } from "./bag";
import { AfterWhatsApp, LeadForm, OpenQuestionFromAd, OrderForm, OwnQuestion, StickyBuy, WaButton } from "./client";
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
      <OpenQuestionFromAd />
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
                <a href="#questions" className="tk-btn tk-btn--line">{t.ask}</a>
              </div>
              <p className="tk-small">{t.heroNote}</p>
            </div>
            <div className="tk-hero__photo">
              <Image src={t.cover} width={1024} height={1024} alt={t.coverAlt} priority sizes="(max-width: 860px) 92vw, 500px" />
            </div>
          </div>
        </section>

        <section className="tk-sheet tk-after-hero">
          <div className="tk-wrap">
            <div className="tk-eras">
              {[<Bag key="b" alt={t.bagAlt} />, <Laptop key="l" alt={t.laptopAlt} />].map((pic, i) => (
                <article key={t.eras[i].name}>
                  <div className="tk-eras__pic">{pic}</div>
                  <h3 className="tk-h3">{t.eras[i].name}</h3>
                  <p className="tk-text">{t.eras[i].text}</p>
                </article>
              ))}
            </div>
            <h2 className="tk-h2 tk-eras__title">{t.erasTitle}</h2>
          </div>
        </section>

        <div className="tk-plaid" aria-hidden="true" />

        <section id="questions" className="tk-sheet">
          <div className="tk-wrap tk-split">
            <div className="tk-split__head">
              <h2 className="tk-h2">{t.questionsTitle}</h2>
              <p className="tk-text">{t.questionsLead}</p>
            </div>
            <div className="tk-qs">
              {t.questions.map((x) => (
                <details key={x.id} id={`q-${x.id}`} name="tk-q" className="tk-q">
                  <summary>{x.q}</summary>
                  <div className="tk-q__body">
                    {x.note ? (
                      <blockquote className="tk-note">
                        <p>{x.note}</p>
                        <footer>{x.from}</footer>
                      </blockquote>
                    ) : null}
                    <p className="tk-text">{x.text}</p>
                    <WaButton kind="ask" text={t.waAbout(x.q)} className="tk-btn tk-btn--line">{t.askThis}</WaButton>
                  </div>
                </details>
              ))}
              <details name="tk-q" className="tk-q">
                <summary>{t.ownTitle}</summary>
                <div className="tk-q__body">
                  <OwnQuestion lang={lang} />
                </div>
              </details>
            </div>
          </div>
        </section>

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
              <WaButton id="story-buy" text={t.waHello}>{t.storyBtn}</WaButton>
            </div>
          </div>
        </section>

        <section id="author" className="tk-sheet">
          <div className="tk-wrap tk-split tk-split--even">
            <div className="tk-who__photo">
              <Image src="/images/aibar.jpg" width={900} height={900} alt={t.whoAlt} sizes="(max-width: 860px) 92vw, 560px" />
            </div>
            <div>
              <h2 className="tk-h2 tk-who__title">{t.whoTitle}</h2>
              {t.whoText.map((p) => (
                <p key={p} className="tk-text tk-text--big">{p}</p>
              ))}
              {founderFacts.length ? (
                <ul className="tk-facts">
                  {founderFacts.map((f) => (
                    <li key={f.ru}>{f[lang]}</li>
                  ))}
                </ul>
              ) : null}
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
            <h2 className="tk-h2 tk-fit__title">{t.fitTitle}</h2>
            <div className="tk-fit">
              <div>
                <h3 className="tk-h3">{t.fitYes}</h3>
                <ul className="tk-ticks">{t.fitYesItems.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
              <div>
                <h3 className="tk-h3">{t.fitNo}</h3>
                <ul className="tk-ticks tk-ticks--no">{t.fitNoItems.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            </div>
          </div>
        </section>

        <section id="order" className="tk-dark">
          <div className="tk-wrap tk-split tk-split--even">
            <div>
              <h2 className="tk-h2">{t.orderTitle}</h2>
              <p className="tk-ship">{bookOffer.preorder[lang]}</p>
              {bookOffer.bonus ? <p className="tk-bonus">{bookOffer.bonus[lang]}</p> : null}
              <p className="tk-text">{t.orderText}</p>
              <ol className="tk-steps">{t.steps.map((s) => <li key={s}>{s}</li>)}</ol>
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
              <OrderForm lang={lang} />
            )}
          </div>
        </section>

        <section id="faq" className="tk-sheet">
          <div className="tk-wrap tk-split">
            <h2 className="tk-h2">{t.faqTitle}</h2>
            <div className="tk-qs">
              {t.faq.map(([q, a]) => (
                <details key={q} className="tk-q">
                  <summary>{q}</summary>
                  <p className="tk-text tk-q__body">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="tk-sheet tk-final">
          <div className="tk-wrap">
            <p className="tk-final__quote">{t.finalTitle}</p>
            <p className="tk-small">{t.finalFrom}</p>
            <WaButton id="final-buy" text={t.waHello}>{t.sticky}</WaButton>
            <p className="tk-small">{bookOffer.preorder[lang]}</p>
            <p className="tk-small">{t.charity}</p>
          </div>
        </section>
      </main>
      <Footer lang={lang} minimal />
      <StickyBuy lang={lang} />
      {leads ? <AfterWhatsApp lang={lang} /> : null}
    </div>
  );
}
