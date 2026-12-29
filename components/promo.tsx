import Image from "next/image";
import { Source_Serif_4 } from "next/font/google";
import { book, bundleOrderUrl } from "@/lib/data";
import { getCatalogBook, booksAuthor } from "@/lib/books";
import { booksAuthorKz, getCatalogBookKz, tetradKz } from "@/lib/books-kz";
import { BUNDLE_PRICE, BUNDLE_SEPARATE_FROM, formatTenge } from "@/lib/offer";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { TrackBookView, TrackedLink } from "@/components/tracked";

type Lang = "ru" | "kk";

// Редакционная антиква для заголовков и крупных цифр. Подключается только на странице комплекта /promo.
const serif = Source_Serif_4({
  variable: "--font-serif",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["400", "500"],
  display: "swap",
});

const price = formatTenge(BUNDLE_PRICE);
const separate = formatTenge(BUNDLE_SEPARATE_FROM);

// Кнопки «Купить» ведут сразу в WhatsApp, нажатие отправляет в Meta InitiateCheckout и Contact.
const orderUrlKk = `https://wa.me/77753928056?text=${encodeURIComponent("Сайттан жазып отырмын: 27 000 ₸ топтаманы (үш кітап, SAPNUM және академия) сатып алғым келеді")}`;

const content = {
  ru: {
    kicker: "Издательство ÖZGERIM",
    titleMain: "Три книги, SAPNUM и академия",
    lead: "Год рекламы вашей компании на SAPNUM, год обучения бизнесу и три книги для тех, кто ведёт своё дело",
    facts: ["3 книги", "Год размещения компании на SAPNUM", "Год в академии SAPNUM"],
    separate: `по отдельности — от ${separate}`,
    installment: "Можно в рассрочку Kaspi на 12 месяцев",
    pay: [
      { title: "Оплата через Kaspi", text: "Напишите нам в WhatsApp, и мы оформим заказ." },
      { title: "Рассрочка на 12 месяцев", text: "Комплект можно оплатить в рассрочку Kaspi на 12 месяцев." },
    ],
    buy: "Купить комплект",
    orderUrl: bundleOrderUrl,
    seeKit: "Что в комплекте",
    kitKicker: "В комплекте",
    kitTitle: `Комплект за ${price}`,
    booksLabel: "Книги",
    bookLink: "Подробнее о книге",
    bookInside: "Что в книге",
    services: [
      { kicker: "SAPNUM", title: "Год размещения компании на SAPNUM", text: "Профиль вашей компании на международной платформе." },
      { kicker: "Академия", title: "Год в академии SAPNUM", text: "Практическое обучение бизнесу: продажи, финансы, команда и масштабирование на реальных международных кейсах." },
    ],
    closeTitle: `Три книги, SAPNUM и академия — ${price}`,
  },
  kk: {
    kicker: "ÖZGERIM баспасы",
    titleMain: "Үш кітап, SAPNUM және академия",
    lead: "Компанияңызды SAPNUM-да бір жыл жарнамалау, бір жыл бизнеске оқу және өз ісін жүргізетіндерге арналған үш кітап",
    facts: ["3 кітап", "Компанияның SAPNUM-да бір жыл орналасуы", "SAPNUM академиясында бір жыл"],
    separate: `бөлек — ${separate}-ден бастап`,
    installment: "Kaspi арқылы 12 айға бөліп төлеуге болады",
    pay: [
      { title: "Kaspi арқылы төлеу", text: "Бізге WhatsApp-қа жазыңыз, тапсырысты рәсімдейміз." },
      { title: "12 айға бөліп төлеу", text: "Топтаманы Kaspi арқылы 12 айға бөліп төлеуге болады." },
    ],
    buy: "Топтаманы сатып алу",
    orderUrl: orderUrlKk,
    seeKit: "Топтамада не бар",
    kitKicker: "Топтамада",
    kitTitle: `Топтама — ${price}`,
    booksLabel: "Кітаптар",
    bookLink: "Кітап туралы толығырақ",
    bookInside: "Кітапта не бар",
    services: [
      { kicker: "SAPNUM", title: "Компанияның SAPNUM-да бір жыл орналасуы", text: "Компанияңыздың халықаралық платформадағы профилі." },
      { kicker: "Академия", title: "SAPNUM академиясында бір жыл", text: "Бизнесті практикалық оқыту: сату, қаржы, команда және масштабтау нақты халықаралық кейстерде." },
    ],
    closeTitle: `Үш кітап, SAPNUM және академия — ${price}`,
  },
};

// Три книги комплекта: обложки и описания берутся из каталога, ничего не дублируется.
// Отрывки (excerpt) сюда не выводим: они сочинены без рукописей.
function kitBooks(lang: Lang) {
  if (lang === "kk") {
    const god = getCatalogBookKz("god-and-businessman")!;
    const nomad = getCatalogBookKz("nomad-money-code")!;
    return [
      { title: tetradKz.title, author: tetradKz.authors, text: [tetradKz.subtitle, tetradKz.note], inside: tetradKz.questions.map((q) => q.title), cover: tetradKz.cover, alt: `«${tetradKz.title}»` },
      { title: god.title, author: booksAuthorKz, text: [god.tagline], inside: [], cover: god.cover, alt: god.alt },
      { title: nomad.title, author: booksAuthorKz, text: [nomad.tagline], inside: [], cover: nomad.cover, alt: nomad.alt },
    ];
  }
  const god = getCatalogBook("god-and-businessman")!;
  const nomad = getCatalogBook("nomad-money-code")!;
  return [
    { title: book.title, author: book.authors, text: [book.subtitle, book.note], inside: book.questions.map((q) => q.title), cover: "/images/tetrad-mockup-v2.jpg", alt: `Обложка книги «${book.title}»` },
    { title: god.title, author: booksAuthor, text: [god.tagline], inside: [], cover: god.cover, alt: god.alt },
    { title: nomad.title, author: booksAuthor, text: [nomad.tagline], inside: [], cover: nomad.cover, alt: nomad.alt },
  ];
}

export function PromoPage({ lang = "ru" }: { lang?: Lang }) {
  const t = content[lang];
  const books = kitBooks(lang);

  return (
    <>
      <TrackBookView />
      {/* Без пунктов меню: из рекламы не уводим на другие страницы (просьба Магжана 29.12.2026). */}
      <Header lang={lang} action={{ href: t.orderUrl, label: t.buy }} />
      <main id="main" lang={lang} className={`${serif.variable} promo pr`}>
        <section className="section--deep pr-hero">
          <div className="wrap pr-hero__grid">
            <div className="pr-hero__text" data-enter>
              <p className="small pr-kicker">{t.kicker}</p>
              <h1 className="pr-h1">{t.titleMain}</h1>
              <p className="body pr-lead">{t.lead}</p>
              <ul className="pr-facts">
                {t.facts.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <p className="pr-price">
                <span className="pr-price__now">{price}</span>
                <span className="pr-price__old">{t.separate}</span>
                <span className="pr-price__pay">{t.installment}</span>
              </p>
              <div className="pr-actions">
                <TrackedLink event="InitiateCheckout" href={t.orderUrl} target="_blank" rel="noopener noreferrer" className="pr-btn">{t.buy}</TrackedLink>
                <a href="#kit" className="pr-ghost">{t.seeKit}</a>
              </div>
            </div>
            <ul className="pr-books" data-enter>
              {books.map((b) => (
                <li key={b.title}>
                  <Image src={b.cover} alt={b.alt} width={928} height={1152} priority sizes="(max-width: 860px) 30vw, 22vw" />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="kit" className="section pr-kit">
          <div className="wrap">
            <p className="small pr-kicker pr-reveal">{t.kitKicker}</p>
            <h2 className="pr-h2 pr-reveal">{t.kitTitle}</h2>
            <p className="body pr-sub pr-reveal">{t.separate}</p>

            <ul className="pr-cards" aria-label={t.booksLabel}>
              {books.map((b, i) => (
                <li key={b.title} className="pr-card pr-reveal">
                  <span className="pr-card__photo">
                    <Image src={b.cover} alt={b.alt} width={928} height={1152} sizes="(max-width: 700px) 86vw, (max-width: 1100px) 33vw, 360px" />
                  </span>
                  <span className="pr-card__no">0{i + 1}</span>
                  <h3 className="pr-card__title">{b.title}</h3>
                  <p className="small pr-card__author">{b.author}</p>
                  <details className="pr-more">
                    <summary>{t.bookLink}</summary>
                    <div className="pr-more__text">
                      {b.text.map((p) => (
                        <p key={p} className="small">{p}</p>
                      ))}
                      {b.inside.length ? (
                        <>
                          <p className="small pr-more__label">{t.bookInside}</p>
                          <ul>
                            {b.inside.map((q) => (
                              <li key={q} className="small">{q}</li>
                            ))}
                          </ul>
                        </>
                      ) : null}
                    </div>
                  </details>
                </li>
              ))}
            </ul>

            <ul className="pr-services">
              {t.services.map((s) => (
                <li key={s.title} className="pr-service pr-reveal">
                  <p className="small">{s.kicker}</p>
                  <h3 className="pr-card__title">{s.title}</h3>
                  <p className="small">{s.text}</p>
                </li>
              ))}
            </ul>

            <div className="pr-buy pr-reveal">
              <p className="pr-price">
                <span className="pr-price__now">{price}</span>
                <span className="pr-price__old">{t.separate}</span>
                <span className="pr-price__pay">{t.installment}</span>
              </p>
              <TrackedLink event="InitiateCheckout" href={t.orderUrl} target="_blank" rel="noopener noreferrer" className="pr-btn">{t.buy}</TrackedLink>
            </div>

            <ul className="pr-pay">
              {t.pay.map((p) => (
                <li key={p.title} className="pr-reveal">
                  <h3 className="pr-card__title">{p.title}</h3>
                  <p className="small">{p.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section--deep pr-close">
          <div className="wrap">
            <h2 className="pr-h2 pr-reveal">{t.closeTitle}</h2>
            <p className="body pr-lead pr-reveal">{t.lead}</p>
            <div className="pr-actions pr-reveal">
              <TrackedLink event="InitiateCheckout" href={t.orderUrl} target="_blank" rel="noopener noreferrer" className="pr-btn">{t.buy}</TrackedLink>
            </div>
          </div>
        </section>
      </main>
      <Footer lang={lang} />
      <TrackedLink event="InitiateCheckout" href={t.orderUrl} target="_blank" rel="noopener noreferrer" className="sticky-cta">{t.buy} · {price}</TrackedLink>
    </>
  );
}
