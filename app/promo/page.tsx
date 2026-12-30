import type { Metadata } from "next";
import { company } from "@/lib/data";
import { PromoPage } from "@/components/promo";

const title = "Год на SAPNUM и в академии за 15 000 ₸, три книги в подарок";
const description = "Год размещения компании на SAPNUM и год в академии SAPNUM за 15 000 ₸. Три книги в подарок. Покупатели могут подать проект на грант для бизнеса до 15 млн ₸. Оплата через Kaspi, можно в рассрочку на 12 месяцев, либо 100% через Freedom Bank.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${company.site}/promo` },
  openGraph: { title, description, type: "website", locale: "ru_RU", url: `${company.site}/promo` },
};

export default function Page() {
  return <PromoPage lang="ru" />;
}
