import type { Metadata } from "next";
import { company } from "@/lib/data";
import { PromoPage } from "@/components/promo";

const title = "Үш кітап, SAPNUM және академия — 27 000 ₸";
const description = "27 000 ₸ топтама: үш кітап, компанияның SAPNUM-да бір жыл орналасуы және SAPNUM академиясында бір жыл. Сатып алушылар 10 млн ₸-ге дейінгі бизнес-грантқа жоба ұсына алады. Kaspi арқылы төлеуге, 12 айға бөліп төлеуге немесе Freedom Bank арқылы 100% төлеуге болады.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${company.site}/kz/promo` },
  openGraph: { title, description, type: "website", locale: "kk_KZ", url: `${company.site}/kz/promo` },
};

export default function Page() {
  return <PromoPage lang="kk" />;
}
