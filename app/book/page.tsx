import type { Metadata } from "next";
import { book, company, coauthor, person } from "@/lib/data";
import { bookOffer, money } from "@/config/book";
import { TetradPage } from "@/components/tetrad/page";

const description = `Роман-дневник дяди и племянника: торговля нулевых и международный бизнес сегодня в одной книге. ${money(bookOffer.price)}. ${bookOffer.preorder.ru}, доставка по всему Казахстану, оплата через Kaspi.`.replaceAll("\u00A0", " ");

export const metadata: Metadata = {
  title: "Книга «Тетрадь в клетку»",
  description,
  alternates: { canonical: `${company.site}/book` },
  openGraph: {
    title: "Дядя начинал с нуля, и я тоже. Книга «Тетрадь в клетку»",
    description,
    type: "website",
    locale: "ru_RU",
    url: `${company.site}/book`,
    images: [{ url: "/images/tetrad-mockup-v2.jpg", width: 928, height: 1152, alt: "Книга «Тетрадь в клетку»" }],
  },
};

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
    availability: "https://schema.org/PreOrder",
    availabilityStarts: bookOffer.shipFrom,
    itemCondition: "https://schema.org/NewCondition",
  },
};

export default function BookPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <TetradPage lang="ru" />
    </>
  );
}
