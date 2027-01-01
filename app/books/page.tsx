import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { book, bookOrderUrl, company } from "@/lib/data";
import { booksAuthor, catalog } from "@/lib/books";
import { BonusAnnounce } from "@/components/book-bonuses";
import { OfferInline } from "@/components/book-offer";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

const description = "Книги издательства Özgerim: Айбар Абилов и Каныш Абилов. 10% от дохода с продаж идёт нуждающимся и приютам для животных.";

export const metadata: Metadata = {
  title: "Книги",
  description,
  alternates: { canonical: `${company.site}/books` },
  openGraph: {
    title: "Книги издательства Özgerim",
    description,
    type: "website",
    locale: "ru_RU",
    url: `${company.site}/books`,
    images: [{ url: "/images/books/find-your-mission.jpg", width: 928, height: 1152, alt: "Книги Айбара Абилова" }],
  },
};

const items = [
  ...catalog.map((b) => ({
    href: `/books/${b.slug}`,
    title: b.title,
    author: booksAuthor,
    cover: b.cover,
    w: 928,
    h: 1152,
    alt: b.alt,
  })),
  {
    href: "/book",
    title: book.title,
    author: book.authors,
    cover: "/images/tetrad-cover.webp",
    w: 1333,
    h: 2000,
    alt: `Обложка книги «${book.title}»`,
  },
];

export default function BooksPage() {
  return (
    <>
      <Header action={{ href: bookOrderUrl, label: "Заказать книгу" }} />
      <main id="main" className="bookpage">
        <section className="bookhero bookhero--list">
          <div className="wrap">
            <div data-enter>
              <p className="small bookhero__kicker">Издательство Özgerim</p>
              <h1 className="h1">Книги</h1>
              <p className="body bookhero__lead">
                {items.length} книг. Каждая — <OfferInline />, «Тетрадь в клетку» — <OfferInline tetrad /> (предзаказ, отправка с 1 февраля), доставка по всему Казахстану. 10% от дохода с продаж идёт нуждающимся и приютам для животных.
              </p>
              <BonusAnnounce />
            </div>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <ul className="shelf">
              {items.map((b) => (
                <li key={b.href}>
                  <Link href={b.href} className="shelf__item">
                    <span className="photo shelf__cover">
                      <Image src={b.cover} width={b.w} height={b.h} alt={b.alt} sizes="(max-width: 600px) 50vw, (max-width: 1000px) 33vw, 300px" />
                    </span>
                    <span className="h3 shelf__title">{b.title}</span>
                    <span className="small">{b.author} · <OfferInline tetrad={b.href.endsWith("/book")} /></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
      <a href={bookOrderUrl} target="_blank" rel="noopener noreferrer" className="sticky-cta">
        Заказать книгу в WhatsApp
      </a>
    </>
  );
}
