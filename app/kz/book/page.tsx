import type { Metadata } from "next";
import { company } from "@/lib/data";
import { bookOffer, money } from "@/config/book";
import { TetradPage } from "@/components/tetrad/page";

const description = `Ағасы мен жиенінің роман-күнделігі: екі мыңыншы жылдардағы сауда және бүгінгі халықаралық бизнес бір кітапта. ${money(bookOffer.price)}. ${bookOffer.preorder.kk}, Қазақстан бойынша жеткізу, төлем Kaspi арқылы.`.replaceAll("\u00A0", " ");

export const metadata: Metadata = {
  title: "«Торкөз дәптер» кітабы",
  description,
  alternates: { canonical: `${company.site}/kz/book` },
  openGraph: {
    title: "Ағам нөлден бастады, мен де. «Торкөз дәптер» кітабы",
    description,
    type: "website",
    locale: "kk_KZ",
    url: `${company.site}/kz/book`,
    images: [{ url: "/images/books/kz/tetrad-abilov-kz.jpg", width: 1024, height: 1024, alt: "«Торкөз дәптер» кітабы" }],
  },
};

export default function BookPageKz() {
  return <TetradPage lang="kk" />;
}
