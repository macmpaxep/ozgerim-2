import type { Metadata } from "next";
import Image from "next/image";
import { book, bookOrderUrl, bookPayment, bookPrice, bookReceiptUrl, company } from "@/lib/data";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Questions } from "@/components/book";
import { CopyCard } from "@/components/copy-card";
import { FounderShort } from "@/components/founder-short";
import { Press } from "@/components/press";
import { TrackBookView, TrackedLink } from "@/components/tracked";

const title = "Книга «Тетрадь в клетку» — Айбар Абилов и Каныш Абилов";
const description =
  "Роман-дневник казахского бизнесмена Айкена Муратовича: от мешка сахара в 1992-м до международного бизнеса. Основано на реальных событиях.";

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
    images: [{ url: "/images/book-desk.webp", width: 1254, height: 1254, alt: "Книга «Тетрадь в клетку»" }],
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
                  {bookPrice} <span>· доставка по всему Казахстану</span>
                </p>
                <div className="bookhero__cta">
                  <TrackedLink event="Contact" withValue={false} href={bookOrderUrl} target="_blank" rel="noopener noreferrer" className="pill pill--glass">
                    Заказать книгу
                  </TrackedLink>
                </div>
              </div>
              <div className="photo bookhero__photo" data-enter>
                <Image
                  src="/images/book-desk.webp"
                  width={1254}
                  height={1254}
                  alt="Книга «Тетрадь в клетку» на рабочем столе"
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
              <h2 className="h2">Как купить книгу</h2>
              <p className="buy__price">{bookPrice}</p>
              <p className="body">Доставка по всему Казахстану.</p>
              <p className="body">
                Переведите {bookPrice} на карту и пришлите чек в WhatsApp.
              </p>
            </div>
            <div className="buy__pay">
              <CopyCard card={bookPayment.card} holder={bookPayment.holder} />
              <p className="small buy__note">
                Из-за пропажи денег со счётов юридических лиц в Казахстане мы временно не можем
                принимать оплату на юридический счёт.
              </p>
              <TrackedLink event="Purchase" href={bookReceiptUrl} target="_blank" rel="noopener noreferrer" className="pill">
                Выслать чек
              </TrackedLink>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <Questions />
          </div>
        </section>

        <FounderShort />
        <Press linked={false} />

        <section className="section section--deep">
          <div className="wrap bookend">
            <h2 className="h2">Хотите прочитать «Тетрадь в клетку»?</h2>
            <p className="body">Напишите нам в WhatsApp — подскажем, как купить книгу.</p>
            <div className="bookend__actions">
              <TrackedLink event="Contact" withValue={false} href={bookOrderUrl} target="_blank" rel="noopener noreferrer" className="pill">
                Заказать книгу
              </TrackedLink>
              <a href="#buy" className="pill">
                Оплатить переводом
              </a>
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
