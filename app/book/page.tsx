import type { Metadata } from "next";
import fs from "node:fs";
import { preload } from "react-dom";
import path from "node:path";
import Image from "next/image";
import { Onest } from "next/font/google";
import { book, bookNewEra, company, coauthor, person } from "@/lib/data";
import { bookEndsAtMs, bookOffer, bookWhatsappUrl, money } from "@/config/book";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { TrackBookView } from "@/components/tracked";
import { BookPrice } from "@/components/book-page/price";
import { BuyButton } from "@/components/book-page/buy";
import { StickyBuy } from "@/components/book-page/sticky-buy";
import { ContactTracker } from "@/components/book-page/contact-tracker";
import { AnswerBonus } from "@/components/book-page/answer-bonus";
import { Spreads, type Spread } from "@/components/book-page/spreads";
import { SapnumTabs } from "@/components/book-page/sapnum-tabs";
import "./book.css";

const strong = Onest({ subsets: ["latin", "cyrillic"], weight: ["600"], variable: "--font-bk-strong" });

const lead = "Как выросли от мешка сахара в 1992-м до международного бизнеса: живые истории и правила из тетради";
const title = "Книга «Тетрадь в клетку» — Айбар Абилов и Каныш Абилов";
const description = `Роман-дневник казахского бизнесмена Каныша Рахмановича. ${money(bookOffer.price)} вместо ${money(bookOffer.oldPrice)} до 31 декабря, доставка по всему Казахстану, оплата через Kaspi.`.replaceAll("\u00A0", " ");

export const metadata: Metadata = {
  title: "Книга «Тетрадь в клетку»",
  description,
  alternates: { canonical: `${company.site}/book` },
  openGraph: {
    title,
    description,
    type: "website",
    locale: "ru_RU",
    url: `${company.site}/book`,
    images: [{ url: "/images/tetrad-mockup-v2.jpg", width: 928, height: 1152, alt: "Книга «Тетрадь в клетку»" }],
  },
};

// В «Что в книге» остаются шесть вопросов; из первого убрана ссылка на отрывок, которого на странице нет.
const questions = [
  ...book.questions.map((q, i) =>
    i === 0 ? { ...q, text: q.text.replace(" Чем это кончилось, вы уже знаете из отрывка.", "") } : q,
  ),
  bookNewEra[3],
  bookNewEra[4],
];

// Развороты: положите файлы в public/images/book/spreads/ (spread-1.jpg, spread-2.jpg ...), они подхватятся сами.
function readSpreads(): Spread[] {
  try {
    const dir = path.join(process.cwd(), "public/images/book/spreads");
    return fs
      .readdirSync(dir)
      .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
      .sort((a, b) => a.localeCompare(b, "en", { numeric: true }))
      .map((f, i) => ({ src: `/images/book/spreads/${f}`, alt: `Разворот ${i + 1} из книги «Тетрадь в клетку»` }));
  } catch {
    return [];
  }
}

const sentences = (t: string) => t.match(/[^.]+\./g)?.map((s) => s.trim()) ?? [t];

const authors = [
  {
    name: person.name,
    roles: person.roles,
    photo: person.photo,
    focus: "50% 50%",
    short:
      "Президент холдинга Özgerim Holding и венчурный инвестор. Под его руководством холдинг объединяет шесть направлений: хедж-фонды, венчурные инвестиции, недвижимость, строительство, благотворительность и издание книг.",
    full: person.bio,
  },
  {
    name: coauthor.name,
    roles: coauthor.roles,
    photo: coauthor.photo,
    focus: "62% 38%",
    short: sentences(coauthor.text).slice(0, 2).join(" "),
    full: [coauthor.text],
  },
];

const faq: { q: string; a: React.ReactNode }[] = [
  { q: "Доставляете ли вы по Казахстану?", a: "Да, доставляем по всему Казахстану. Детали доставки уточните в WhatsApp при заказе." },
  {
    q: "Как оплатить?",
    a: "Через Kaspi. Вы пишете нам в WhatsApp, мы присылаем счёт Kaspi на ваш номер или Kaspi QR. Оплатили, и мы отправляем книгу.",
  },
  { q: "На каком языке книга?", a: "На русском." },
  { q: "Можно купить книгу в подарок?", a: "Да. Напишите об этом в WhatsApp, и мы всё обсудим." },
];

// Разметка для поисковиков: книга и предложение.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Book",
  name: book.title,
  description: book.subtitle,
  inLanguage: "ru",
  image: `${company.site}/images/tetrad-mockup-v2.jpg`,
  url: `${company.site}/book`,
  author: [
    { "@type": "Person", name: person.name },
    { "@type": "Person", name: coauthor.name },
  ],
  publisher: { "@type": "Organization", name: "Özgerim" },
  offers: {
    "@type": "Offer",
    url: `${company.site}/book`,
    price: String(bookOffer.price),
    priceCurrency: "KZT",
    priceValidUntil: new Date(bookEndsAtMs).toISOString().slice(0, 10),
    availability: "https://schema.org/InStock",
    itemCondition: "https://schema.org/NewCondition",
  },
};

export default function BookPage() {
  const spreads = readSpreads();
  // обложка первого экрана: просим браузер загрузить её раньше шрифтов и скриптов
  preload("/images/book/hero-480.webp", {
    as: "image",
    imageSrcSet: "/images/book/hero-480.webp 480w, /images/book/hero-880.webp 880w",
    imageSizes: "(max-width: 860px) 240px, 440px",
    fetchPriority: "high",
  });
  return (
    <div className={`bk-scope ${strong.variable}`}>
      <Header
        action={{ href: bookWhatsappUrl, label: "Купить книгу" }}
        actionClassName="bk-btn bk-btn--header"
        actionProduct="tetrad"
      />
      <TrackBookView product="tetrad" />
      <ContactTracker />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main id="main" className="bk">
        {/* 1. Первый экран */}
        <section className="bk-hero">
          <div className="bk-wrap bk-hero__grid">
            <div className="bk-hero__photo">
              {/* Обложка в первом экране: готовые файлы 480 и 880 px, без обращения к оптимизатору, чтобы грузилась как можно раньше */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/book/hero-480.webp"
                srcSet="/images/book/hero-480.webp 480w, /images/book/hero-880.webp 880w"
                sizes="(max-width: 860px) 240px, 440px"
                width={480}
                height={596}
                alt="Обложка книги «Тетрадь в клетку» — Айбар Абилов и Каныш Абилов"
                fetchPriority="high"
                decoding="async"
              />
            </div>
            <div className="bk-hero__text">
              <h1 className="bk-h1">{book.title}</h1>
              <p className="bk-lead">{lead}</p>
              <BookPrice />
              <BuyButton id="hero-buy" />
              <p className="bk-small bk-hero__note">Оплата через Kaspi · доставка по Казахстану</p>
            </div>
          </div>
        </section>

        {/* 2. Бонус автора */}
        <AnswerBonus />

        {/* 3. Что в книге */}
        <section id="inside" className="bk-section">
          <div className="bk-wrap">
            <h2 className="bk-h2">{book.questionsTitle}</h2>
            <p className="bk-text bk-section__lead">{book.questionsLead}</p>
            <ul className="bk-qa">
              {questions.map((q) => (
                <li key={q.title}>
                  <h3 className="bk-h3">{q.title}</h3>
                  <p className="bk-text">{q.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 4. Первые страницы: блок появляется, когда в public/images/book/spreads/ лежат файлы */}
        {spreads.length ? (
          <section id="spreads" className="bk-section">
            <div className="bk-wrap">
              <h2 className="bk-h2">Листайте первые страницы</h2>
              <Spreads items={spreads} />
            </div>
          </section>
        ) : null}

        {/* 5. Об авторах */}
        <section id="authors" className="bk-section">
          <div className="bk-wrap">
            <h2 className="bk-h2">Об авторах</h2>
            <div className="bk-authors">
              {authors.map((a) => (
                <article key={a.name} className="bk-author">
                  <div className="bk-author__head">
                    <div className="bk-author__photo">
                      <Image src={a.photo} width={900} height={1125} alt={a.name} sizes="(max-width: 760px) 96px, 120px" style={{ objectPosition: a.focus }} loading="lazy" />
                    </div>
                    <div>
                      <h3 className="bk-h3">{a.name}</h3>
                      <p className="bk-small bk-author__roles">{a.roles.join(" · ")}</p>
                    </div>
                  </div>
                  <p className="bk-text">{a.short}</p>
                  <details className="bk-more">
                    <summary>Читать полностью</summary>
                    {a.full.map((p) => (
                      <p key={p.slice(0, 24)} className="bk-text">
                        {p}
                      </p>
                    ))}
                  </details>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. SAPNUM */}
        <section id="sapnum" className="bk-section">
          <div className="bk-wrap">
            <h2 className="bk-h2">Ещё бонус: доступ к SAPNUM</h2>
            <p className="bk-text bk-section__lead">Международная платформа, где предприниматели находят инвесторов, партнёров и заказы.</p>
            <SapnumTabs />
          </div>
        </section>

        {/* 7. Как купить */}
        <section id="how" className="bk-section">
          <div className="bk-wrap">
            <h2 className="bk-h2">Как купить</h2>
            <ol className="bk-steps">
              <li>
                <h3 className="bk-h3">Пишете в WhatsApp</h3>
                <p className="bk-text">Нажмите «Купить в WhatsApp»: сообщение уже готово, останется отправить.</p>
              </li>
              <li>
                <h3 className="bk-h3">Оплачиваете в Kaspi</h3>
                {bookOffer.kaspiPayUrl ? (
                  <p className="bk-text">
                    <a className="bk-btn bk-btn--ghost" href={bookOffer.kaspiPayUrl} target="_blank" rel="noopener noreferrer">
                      Оплатить в Kaspi
                    </a>
                  </p>
                ) : (
                  <p className="bk-text">Оплата через Kaspi: пришлём счёт на ваш номер.</p>
                )}
              </li>
              <li>
                <h3 className="bk-h3">Получаете книгу</h3>
                <p className="bk-text">
                  Доставка по всему Казахстану. Детали уточним в переписке.
                </p>
              </li>
            </ol>
          </div>
        </section>

        {/* 8. Вопросы */}
        <section id="faq" className="bk-section">
          <div className="bk-wrap">
            <h2 className="bk-h2">Вопросы</h2>
            <div className="bk-faq">
              {faq.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p className="bk-text">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Финал */}
        <section className="bk-section bk-final">
          <div className="bk-wrap">
            <h2 className="bk-h2">Хотите прочитать «{book.title}»?</h2>
            <BookPrice align="center" />
            <BuyButton id="final-buy" />
            <p className="bk-small">10% с продаж идёт нуждающимся и приютам для животных.</p>
          </div>
        </section>
      </main>
      <Footer />
      <StickyBuy />
    </div>
  );
}
