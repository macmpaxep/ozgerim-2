import type { Metadata } from "next";
import { company } from "@/lib/data";
import { PromoPage } from "@/components/promo";

const title = "Три книги, SAPNUM и академия — 27 000 ₸";
const description = "Комплект за 27 000 ₸: три книги, год размещения компании на SAPNUM и год в академии SAPNUM. Бонус для покупателей: 5 000 000 ₸ на запуск или развитие своего дела и ещё 30 призов.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${company.site}/promo` },
  openGraph: { title, description, type: "website", locale: "ru_RU", url: `${company.site}/promo` },
};

export default function Page() {
  return <PromoPage lang="ru" />;
}
