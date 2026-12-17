import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "@/lib/data";
import { bookNewEraKz, tetradKz as book } from "@/lib/books-kz";
import { BundlePrice } from "@/components/book-offer";
import { Sapnum } from "@/components/sapnum";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { FounderShort } from "@/components/founder-short";
import { Press } from "@/components/press";
import { TrackBookView, TrackedLink } from "@/components/tracked";

const title = "Үш кітап, SAPNUM және академия — 27 000 ₸";
const description =
  "27 000 ₸ топтама: «Торкөз дәптер» (Қаныш Әбілов пен Айбар Әбілов бірге жазған роман), «Құдай және кәсіпкердің менталитеті», «Көшпенділердің ақша коды», компанияңыздың SAPNUM-да бір жыл орналасуы және SAPNUM академиясында бір жыл.";

export const metadata: Metadata = {
  title: "Топтама: үш кітап, SAPNUM және академия",
  description,
  alternates: { canonical: `${company.site}/kz/book` },
  openGraph: {
    title,
    description,
    type: "website",
    locale: "kk_KZ",
    url: `${company.site}/kz/book`,
    images: [{ url: book.cover, width: 1024, height: 1024, alt: "Топтама: «Торкөз дәптер» кітабы, SAPNUM және академия" }],
  },
};

const orderUrl = `https://wa.me/77753928056?text=${encodeURIComponent("Сайттан жазып отырмын: 27 000 ₸ топтаманы (үш кітап, SAPNUM және академия) сатып алғым келеді")}`;

export default function BookPageKz() {
  return (
    <>
      <Header lang="kk" action={{ href: orderUrl, label: "Топтаманы сатып алу" }} />
      <TrackBookView />
      <main id="main" lang="kk" className="bookpage">
        <section className="bookhero">
          <div className="wrap">
            <div className="bookhero__grid">
              <div data-enter>
                <p className="small bookhero__kicker">Топтама · Özgerim баспасы</p>
                <h1 className="h1">Үш кітап, SAPNUM және академия</h1>
                <p className="body bookhero__lead">
                  Үш кітап: «Торкөз дәптер», «Құдай және кәсіпкердің менталитеті» және «Көшпенділердің ақша коды». Компанияңыздың SAPNUM-да бір жыл орналасуы және SAPNUM академиясында бір жыл.
                </p>
                <p className="small bookhero__note">{book.authorsLine}</p>
                <p className="bookhero__price">
                  <BundlePrice lang="kk" suffix={<span>· кітаптарды бүкіл Қазақстан бойынша жеткізу</span>} />
                </p>
                <div className="bookhero__cta">
                  <TrackedLink event="Contact" withValue={false} href={orderUrl} target="_blank" rel="noopener noreferrer" className="pill pill--glass">
                    Топтаманы 27 000 ₸-ге сатып алу
                  </TrackedLink>
                </div>
                <p className="small bookhero__note">
                  Сатып алушылар арасында — пәтердің алғашқы жарнасына 5 000 000 ₸ және 30 жүлде. Ережелер: <Link href="/kz/promo">ozgerim.com/kz/promo</Link>
                </p>
              </div>
              <div className="photo bookhero__photo" data-enter>
                <Image
                  src={book.cover}
                  width={1024}
                  height={1024}
                  alt="Топтамаға кіретін «Торкөз дәптер» кітабы жұмыс үстелінде"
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
              <h2 className="h2">Топтаманы қалай сатып алуға болады</h2>
              <p className="buy__price"><BundlePrice lang="kk" /></p>
              <p className="body">Кітаптарды бүкіл Қазақстан бойынша жеткізу.</p>
              <p className="body">Тапсырыс беру үшін бізге WhatsApp-қа жазыңыз.</p>
            </div>
            <div className="buy__pay">
              <TrackedLink event="Contact" withValue={false} href={orderUrl} target="_blank" rel="noopener noreferrer" className="pill">
                Топтаманы 27 000 ₸-ге сатып алу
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
            <h2 className="h2">Үш кітап, SAPNUM және академия — 27 000 ₸</h2>
            <p className="body">Бізге WhatsApp-қа жазыңыз — топтаманы рәсімдеп береміз.</p>
            <p className="bookend__price"><BundlePrice lang="kk" /></p>
            <div className="bookend__actions">
              <TrackedLink event="Contact" withValue={false} href={orderUrl} target="_blank" rel="noopener noreferrer" className="pill">
                Топтаманы сатып алу
              </TrackedLink>
            </div>
          </div>
        </section>
      </main>
      <Footer lang="kk" />
      <TrackedLink event="Contact" withValue={false} href={orderUrl} target="_blank" rel="noopener noreferrer" className="sticky-cta">
        WhatsApp-та топтаманы сатып алу
      </TrackedLink>
    </>
  );
}
