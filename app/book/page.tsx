import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { book, bookNewEra, bookOrderUrl, company } from "@/lib/data";
import { BookBonuses } from "@/components/book-bonuses";
import { Included, Sapnum } from "@/components/sapnum";
import { BundlePrice } from "@/components/book-offer";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Questions } from "@/components/book";
import { FounderShort } from "@/components/founder-short";
import { Press } from "@/components/press";
import { TrackBookView, TrackedLink } from "@/components/tracked";

const title = "Три книги, SAPNUM и академия — 27 000 ₸";
const description =
  "Комплект за 27 000 ₸: «Тетрадь в клетку» (роман, который дядя и племянник Абиловы написали вместе), «Бог и ментальность бизнесмена», «Код денег номадов», год размещения компании на SAPNUM и год в академии SAPNUM.";

export const metadata: Metadata = {
  title: "Комплект: три книги, SAPNUM и академия",
  description,
  alternates: { canonical: `${company.site}/book` },
  openGraph: {
    title,
    description,
    type: "website",
    locale: "ru_RU",
    url: `${company.site}/book`,
    images: [{ url: "/images/tetrad-mockup-v2.jpg", width: 928, height: 1152, alt: "Комплект: книга «Тетрадь в клетку», SAPNUM и академия" }],
  },
};

export default function BookPage() {
  return (
    <>
      <Header action={{ href: bookOrderUrl, label: "Купить комплект" }} />
      <TrackBookView />
      <main id="main" className="bookpage">
        <section className="bookhero">
          <div className="wrap">
            <div className="bookhero__grid">
              <div data-enter>
                <p className="small bookhero__kicker">Комплект · Издательство Özgerim</p>
                <h1 className="h1">Три книги, SAPNUM и академия</h1>
                <p className="body bookhero__lead">
                  Три книги: «Тетрадь в клетку», «Бог и ментальность бизнесмена» и «Код денег номадов». Год размещения вашей компании на SAPNUM и год в академии SAPNUM.
                </p>
                <p className="small bookhero__note">{book.authorsLine}</p>
                <p className="bookhero__price">
                  <BundlePrice lang="ru" suffix={<span>· доставка книг по всему Казахстану</span>} />
                </p>
                <div className="bookhero__cta">
                  <TrackedLink event="Contact" withValue={false} href={bookOrderUrl} target="_blank" rel="noopener noreferrer" className="pill pill--glass">
                    Купить комплект за 27 000 ₸
                  </TrackedLink>
                </div>
                <p className="small bookhero__note">
                  Среди покупателей — 5 000 000 ₸ на первый взнос за квартиру и 30 призов. Правила: <Link href="/promo">ozgerim.com/promo</Link>
                </p>
                <BookBonuses title={book.title} heading="Что вы получите вместе с комплектом" button="Купить комплект в WhatsApp" message="Здравствуйте! Хочу купить комплект за 27 000 ₸ (три книги, SAPNUM и академия). Расскажите, пожалуйста, про бонусы." subtitle="Эти бонусы получает каждый покупатель." first="В комплекте: год размещения компании на SAPNUM и год в академии SAPNUM." />
              </div>
              <div className="photo bookhero__photo bookhero__photo--cover bookhero__photo--mock" data-enter>
                <Image
                  src="/images/tetrad-mockup-v2.jpg"
                  width={928}
                  height={1152}
                  alt="Обложка книги «Тетрадь в клетку» из комплекта — Айбар Абилов и Каныш Абилов"
                  priority
                  sizes="(max-width: 860px) 340px, 480px"
                />
              </div>
            </div>
          </div>
        </section>

        <Sapnum />

        <section id="buy" className="section section--soft">
          <div className="wrap buy">
            <div className="buy__head">
              <h2 className="h2">Как купить комплект</h2>
              <p className="buy__price"><BundlePrice lang="ru" /></p>
              <p className="body">Доставка книг по всему Казахстану.</p>
              <p className="body">Чтобы заказать, напишите нам в WhatsApp.</p>
            </div>
            <div className="buy__pay">
              <Included />
              <TrackedLink event="Contact" withValue={false} href={bookOrderUrl} target="_blank" rel="noopener noreferrer" className="pill">
                Купить комплект за 27 000 ₸
              </TrackedLink>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <Questions extra={bookNewEra} />
          </div>
        </section>

        <FounderShort />
        <Press linked={false} />

        <section className="section section--deep">
          <div className="wrap bookend">
            <h2 className="h2">Три книги, SAPNUM и академия — 27 000 ₸</h2>
            <p className="body">Напишите нам в WhatsApp — оформим комплект.</p>
            <p className="bookend__price"><BundlePrice lang="ru" /></p>
            <div className="bookend__actions">
              <TrackedLink event="Contact" withValue={false} href={bookOrderUrl} target="_blank" rel="noopener noreferrer" className="pill">
                Купить комплект
              </TrackedLink>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <TrackedLink event="Contact" withValue={false} href={bookOrderUrl} target="_blank" rel="noopener noreferrer" className="sticky-cta">
        Купить комплект в WhatsApp
      </TrackedLink>
    </>
  );
}
