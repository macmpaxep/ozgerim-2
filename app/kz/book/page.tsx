import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "@/lib/data";
import { bookNewEraKz, tetradKz as book } from "@/lib/books-kz";
import { OfferPrice } from "@/components/book-offer";
import { Sapnum } from "@/components/sapnum";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { FounderShort } from "@/components/founder-short";
import { Press } from "@/components/press";
import { TrackBookView, TrackedLink } from "@/components/tracked";

const title = "«Торкөз дәптер» кітабы — Айбар Әбілов пен Қаныш Әбілов";
const description =
  "Роман-дневник казахского бизнесмена Каныша Рахмановича: от мешка сахара в 1992-м до международного бизнеса. Основано на реальных событиях.";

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

const orderUrl = `https://wa.me/77753928056?text=${encodeURIComponent("«Торкөз дәптер» кітабын сатып алғым келеді")}`;
const questionUrl = `https://wa.me/77753928056?text=${encodeURIComponent("Сәлеметсіз бе! «Торкөз дәптер» кітабы бойынша сұрағым бар")}`;

export default function BookPageKz() {
  return (
    <>
      <Header lang="kk" action={{ href: orderUrl, label: "Кітап сатып алу" }} />
      <TrackBookView product="tetrad" />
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
                  <OfferPrice tetrad lang="kk" suffix={<span>· бүкіл Қазақстан бойынша жеткізу</span>} />
                </p>
                <div className="bookhero__cta">
                  <TrackedLink event="InitiateCheckout" product="tetrad" href={orderUrl} target="_blank" rel="noopener noreferrer" className="pill pill--glass">
                    Кітап сатып алу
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

        <Sapnum lang="kk" />

        <section id="buy" className="section section--soft">
          <div className="wrap buy">
            <div className="buy__head">
              <h2 className="h2">Кітапты қалай сатып алуға болады</h2>
              <p className="buy__price"><OfferPrice tetrad lang="kk" /></p>
              <p className="body">Бүкіл Қазақстан бойынша жеткізу.</p>
              <p className="body">Тапсырыс беру үшін бізге WhatsApp-қа жазыңыз.</p>
            </div>
            <div className="buy__pay">
              <TrackedLink event="InitiateCheckout" product="tetrad" href={orderUrl} target="_blank" rel="noopener noreferrer" className="pill">
                Кітап сатып алу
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
                {[...book.questions, ...bookNewEraKz].map((q, i) => (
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
            <p className="body">Кітапты сатып алыңыз немесе бізге WhatsApp-қа жазыңыз — қажет нәрсенің бәрін айтамыз.</p>
            <p className="bookend__price"><OfferPrice tetrad lang="kk" /></p>
            <div className="bookend__actions">
              <TrackedLink event="InitiateCheckout" product="tetrad" href={orderUrl} target="_blank" rel="noopener noreferrer" className="pill">
                Кітап сатып алу
              </TrackedLink>
              <TrackedLink event="Contact" withValue={false} href={questionUrl} target="_blank" rel="noopener noreferrer" className="pill pill--glass">
                WhatsApp-қа жазу
              </TrackedLink>
            </div>
            <p className="small bookend__raffle">
              Топтама сатып алушыларға: алғашқы жарнаға 5 000 000 ₸ пәтер ұтысы. <Link href="/kz/promo">Ұтыс туралы толығырақ</Link>
            </p>
          </div>
        </section>
      </main>
      <Footer lang="kk" />
      <TrackedLink event="InitiateCheckout" product="tetrad" href={orderUrl} target="_blank" rel="noopener noreferrer" className="sticky-cta">
        WhatsApp-та кітап сатып алу
      </TrackedLink>
    </>
  );
}
