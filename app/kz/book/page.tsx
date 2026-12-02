import type { Metadata } from "next";
import Image from "next/image";
import { bookPayment, bookPrice, company } from "@/lib/data";
import { bookReceiptUrlKz as bookReceiptUrl, tetradKz as book } from "@/lib/books-kz";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CopyCard } from "@/components/copy-card";
import { FounderShort } from "@/components/founder-short";
import { Press } from "@/components/press";
import { TrackBookView, TrackedLink } from "@/components/tracked";

const title = "«Торкөз дәптер» кітабы — Айбар Абилов пен Каныш Абилов";
const description =
  "Роман-дневник казахского бизнесмена Айкена Муратовича: от мешка сахара в 1992-м до международного бизнеса. Основано на реальных событиях.";

export const metadata: Metadata = {
  title: "«Торкөз дәптер» кітабы",
  description,
  alternates: { canonical: `${company.site}/kz/book` },
  openGraph: {
    title,
    description,
    type: "website",
    locale: "kk_KZ",
    url: `${company.site}/kz/book`,
    images: [{ url: book.cover, width: 1024, height: 1024, alt: "«Торкөз дәптер» кітабы" }],
  },
};

const orderUrl = `https://wa.me/77753928056?text=${encodeURIComponent("«Торкөз дәптер» кітабына тапсырыс бергім келеді")}`;

export default function BookPageKz() {
  return (
    <>
      <Header lang="kk" action={{ href: orderUrl, label: "Тапсырыс беру" }} />
      <TrackBookView />
      <main id="main" lang="kk" className="bookpage">
        <section className="bookhero">
          <div className="wrap">
            <div className="bookhero__grid">
              <div data-enter>
                <p className="small bookhero__kicker">Роман-күнделік · Özgerim баспасы</p>
                <h1 className="h1">Торкөз дәптер</h1>
                <p className="body bookhero__lead">{book.subtitle}</p>
                <p className="small bookhero__note">{book.note}</p>
                <p className="small bookhero__note">Авторлары: {book.authors}</p>
                <p className="bookhero__price">
                  {bookPrice} <span>· бүкіл Қазақстан бойынша жеткізу</span>
                </p>
                <div className="bookhero__cta">
                  <TrackedLink event="Contact" withValue={false} href={orderUrl} target="_blank" rel="noopener noreferrer" className="pill pill--glass">
                    Кітапқа тапсырыс беру
                  </TrackedLink>
                </div>
              </div>
              <div className="photo bookhero__photo" data-enter>
                <Image
                  src={book.cover}
                  width={1024}
                  height={1024}
                  alt="Жұмыс үстеліндегі «Торкөз дәптер» кітабы"
                  priority
                  sizes="(max-width: 860px) 100vw, 480px"
                />
              </div>
            </div>
          </div>
        </section>

        <section id="buy" className="section section--soft">
          <div className="wrap buy">
            <div className="buy__head">
              <h2 className="h2">Кітапты қалай сатып алуға болады</h2>
              <p className="buy__price">{bookPrice}</p>
              <p className="body">Бүкіл Қазақстан бойынша жеткізу.</p>
              <p className="body">
                Картаға {bookPrice} аударып, чекті WhatsApp-қа жіберіңіз.
              </p>
            </div>
            <div className="buy__pay">
              <CopyCard card={bookPayment.card} holder={bookPayment.holder} lang="kk" />
              <p className="small buy__note">
                Қазақстанда заңды тұлғалардың шоттарынан ақша жоғалуына байланысты біз уақытша заңды тұлға шотына төлем қабылдай алмаймыз.
              </p>
              <TrackedLink event="Purchase" href={bookReceiptUrl} target="_blank" rel="noopener noreferrer" className="pill">
                Чек жіберу
              </TrackedLink>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <div className="qa">
              <div className="qa__head">
                <h3 className="h2">{book.questionsTitle}</h3>
                <p className="small">{book.questionsLead}</p>
              </div>
              <ol className="qa__list">
                {book.questions.map((q, i) => (
                  <li key={q.title}>
                    <span className="qa__no">0{i + 1}</span>
                    <h4 className="h3">{q.title}</h4>
                    <p className="small">{q.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <FounderShort lang="kk" />
        <Press linked={false} lang="kk" />

        <section className="section section--deep">
          <div className="wrap bookend">
            <h2 className="h2">«Торкөз дәптер» кітабын оқығыңыз келе ме?</h2>
            <p className="body">Бізге WhatsApp-қа жазыңыз — кітапты қалай сатып алуға болатынын айтамыз.</p>
            <div className="bookend__actions">
              <TrackedLink event="Contact" withValue={false} href={orderUrl} target="_blank" rel="noopener noreferrer" className="pill">
                Кітапқа тапсырыс беру
              </TrackedLink>
              <a href="#buy" className="pill">
                Аударыммен төлеу
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer lang="kk" />
      <TrackedLink event="Contact" withValue={false} href={orderUrl} target="_blank" rel="noopener noreferrer" className="sticky-cta">
        WhatsApp-та тапсырыс беру
      </TrackedLink>
    </>
  );
}
