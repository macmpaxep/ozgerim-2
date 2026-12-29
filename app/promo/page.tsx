import type { Metadata } from "next";
import { company } from "@/lib/data";
import { PromoPage } from "@/components/promo";

const title = "Три книги, SAPNUM и академия — 15 000 ₸";
const description = "Комплект за 15 000 ₸: три книги, год размещения компании на SAPNUM и год в академии SAPNUM. Покупатели могут подать проект на грант для бизнеса до 15 млн ₸. Оплата через Kaspi, можно в рассрочку на 12 месяцев, либо 100% через Freedom Bank.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${company.site}/promo` },
  openGraph: { title, description, type: "website", locale: "ru_RU", url: `${company.site}/promo` },
};

export default function Page() {
  return <PromoPage lang="ru" />;
}
