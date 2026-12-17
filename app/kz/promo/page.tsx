import type { Metadata } from "next";
import { company } from "@/lib/data";
import { PromoPage } from "@/components/promo";

const title = "Үш кітап, SAPNUM және академия — 27 000 ₸";
const description = "27 000 ₸ топтама: үш кітап, компанияның SAPNUM-да бір жыл орналасуы және SAPNUM академиясында бір жыл. Сатып алушыларға бонус: өз пәтеріңіздің алғашқы жарнасына 5 000 000 ₸ және тағы 30 жүлде.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${company.site}/kz/promo` },
  openGraph: { title, description, type: "website", locale: "kk_KZ", url: `${company.site}/kz/promo` },
};

export default function Page() {
  return <PromoPage lang="kk" />;
}
