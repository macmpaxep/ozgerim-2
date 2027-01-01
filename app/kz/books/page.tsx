import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "@/lib/data";
import { booksAuthorKz as booksAuthor, catalogKz as catalog, charityKz, tetradKz as book } from "@/lib/books-kz";
import { OfferInline } from "@/components/book-offer";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

const description = "Özgerim баспасының кітаптары: Айбар Әбілов пен Қаныш Әбілов. Сатылымнан түскен табыстың 10%-ы мұқтаж жандар мен жануарлар баспанасына беріледі.";

export const metadata: Metadata = {
  title: "Кітаптар",
  description,
  alternates: { canonical: `${company.site}/kz/books` },
  openGraph: {
    title: "Özgerim баспасының кітаптары",
    description,
    type: "website",
    locale: "kk_KZ",
    url: `${company.site}/kz/books`,
    images: [{ url: "/images/books/kz/find-your-mission-v2.jpg", width: 928, height: 1152, alt: "Айбар Әбіловтың кітаптары" }],
  },
};

const items = [
  ...catalog.map((b) => ({
    href: `/kz/books/${b.slug}`,
    title: b.title,
    author: booksAuthor,
    cover: b.cover,
    w: 928,
    h: 1152,
    alt: b.alt,
  })),
  {
    href: "/kz/book",
    title: book.title,
    author: book.authors,
    cover: book.cover,
    w: 1024,
    h: 1024,
    alt: `Жұмыс үстеліндегі «${book.title}» кітабы`,
  },
];

const orderUrl = `https://wa.me/77753928056?text=${encodeURIComponent("Сайттан жазып тұрмын, кітапты қалай сатып алуға болады?")}`;

export default function BooksPageKz() {
  return (
    <>
      <Header lang="kk" action={{ href: orderUrl, label: "Тапсырыс беру" }} />
      <main id="main" lang="kk" className="bookpage">
        <section className="bookhero bookhero--list">
          <div className="wrap">
            <div data-enter>
              <p className="small bookhero__kicker">Özgerim баспасы</p>
              <h1 className="h1">Кітаптар</h1>
              <p className="body bookhero__lead">
                {items.length} кітап. Әрқайсысы — <OfferInline />, «Торкөз дәптер» — <OfferInline tetrad /> (алдын ала тапсырыс, жөнелту 1 ақпаннан), бүкіл Қазақстан бойынша жеткізіледі. {charityKz}
              </p>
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
      <Footer lang="kk" />
      <a href={orderUrl} target="_blank" rel="noopener noreferrer" className="sticky-cta">
        WhatsApp-та тапсырыс беру
      </a>
    </>
  );
}
