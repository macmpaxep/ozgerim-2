import type { Metadata } from "next";
import { company } from "@/lib/data";
import { PromoPage } from "@/components/promo";

const title = "Розыгрыш квартиры в Астане";
const description = "Купите книгу «Тетрадь в клетку» и участвуйте в розыгрыше: квартира на левом берегу Астаны и ещё 30 призов.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${company.site}/promo` },
  openGraph: { title, description, type: "website", locale: "ru_RU", url: `${company.site}/promo` },
};

export default function Page() {
  return <PromoPage lang="ru" />;
}
