import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { book, bookNewEra, bookOrderUrl, company } from "@/lib/data";
import { BookBonuses } from "@/components/book-bonuses";
import { Included, Sapnum } from "@/components/sapnum";
import { OfferPrice } from "@/components/book-offer";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Questions } from "@/components/book";
import { FounderShort } from "@/components/founder-short";
import { Press } from "@/components/press";
import { TrackBookView, TrackedLink } from "@/components/tracked";

const title = "Книга «Тетрадь в клетку» — Айбар Абилов и Каныш Абилов";
const description =
  "Роман-дневник казахского бизнесмена Каныша Рахмановича: от мешка сахара в 1992-м до международного бизнеса. Основано на реальных событиях.";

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

export default function BookPage() {
  return (
    <>
      <Header action={{ href: bookOrderUrl, label: "Заказать книгу" }} />
      <TrackBookView />
      <main id="main" className="bookpage">
        <section className="bookhero">
          <div className="wrap">
            <div className="bookhero__grid">
              <div data-enter>
                <p className="small bookhero__kicker">Роман-дневник · Издательство Özgerim</p>
                <h1 className="h1">Тетрадь в клетку</h1>
                <p className="body bookhero__lead">{book.subtitle}</p>
                <p className="small bookhero__note">{book.note}</p>
                <p className="small bookhero__note">Авторы: {book.authors}</p>
                <p className="bookhero__price">
                  <OfferPrice tetrad lang="ru" suffix={<span>· доставка по всему Казахстану</span>} />
                </p>
                <div className="bookhero__cta">
                  <TrackedLink event="Contact" withValue={false} href={bookOrderUrl} target="_blank" rel="noopener noreferrer" className="pill pill--glass">
                    Заказать книгу
                  </TrackedLink>
                  <Link href="/promo" className="pill pill--glass">
                    Розыгрыш квартиры в Астане
                  </Link>
                </div>
                <BookBonuses title={book.title} subtitle="Эти бонусы получает каждый покупатель." first="Доступ к платформе SAPNUM: обучение для начинающих или год размещения для действующего бизнеса." />
              </div>
              <div className="photo bookhero__photo bookhero__photo--cover bookhero__photo--mock" data-enter>
                <Image
                  src="/images/tetrad-mockup-v2.jpg"
                  width={928}
                  height={1152}
                  alt="Обложка книги «Тетрадь в клетку» — Айбар Абилов и Каныш Абилов"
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
              <h2 className="h2">Как купить книгу</h2>
              <p className="buy__price"><OfferPrice tetrad lang="ru" /></p>
              <p className="body">Доставка по всему Казахстану.</p>
              <p className="body">Чтобы заказать, напишите нам в WhatsApp.</p>
            </div>
            <div className="buy__pay">
              <Included />
              <TrackedLink event="Contact" withValue={false} href={bookOrderUrl} target="_blank" rel="noopener noreferrer" className="pill">
                Заказать книгу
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
            <h2 className="h2">Хотите прочитать «Тетрадь в клетку»?</h2>
            <p className="body">Напишите нам в WhatsApp — подскажем, как купить книгу.</p>
            <p className="bookend__price"><OfferPrice tetrad lang="ru" /></p>
            <div className="bookend__actions">
              <TrackedLink event="Contact" withValue={false} href={bookOrderUrl} target="_blank" rel="noopener noreferrer" className="pill">
                Заказать книгу
              </TrackedLink>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <TrackedLink event="Contact" withValue={false} href={bookOrderUrl} target="_blank" rel="noopener noreferrer" className="sticky-cta">
        Заказать книгу в WhatsApp
      </TrackedLink>
    </>
  );
}
