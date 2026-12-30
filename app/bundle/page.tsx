import type { Metadata } from "next";
import { company } from "@/lib/data";
import { BundlePage } from "@/components/bundle";

const title = "Комплект из трёх книг для предпринимателей — 15 000 ₸";
const description =
  "«Тетрадь в клетку», «Бог и ментальность бизнесмена», «Код денег номадов», год размещения вашей компании на SAPNUM и год в академии SAPNUM. 15 000 ₸, доставка книг по Казахстану, можно в рассрочку Kaspi на 12 месяцев.";

export const metadata: Metadata = {
  title: "Комплект из трёх книг для предпринимателей",
  description,
  alternates: { canonical: `${company.site}/bundle` },
  openGraph: {
    title,
    description,
    type: "website",
    locale: "ru_RU",
    url: `${company.site}/bundle`,
    images: [{ url: "/images/bundle/og.jpg", width: 1200, height: 630, alt: "Три книги комплекта" }],
  },
};

export default function Page() {
  return <BundlePage lang="ru" />;
}
