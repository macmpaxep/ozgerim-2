import type { Metadata } from "next";
import { company } from "@/lib/data";
import { PromoPage } from "@/components/promo";

const title = "SAPNUM мен академияда бір жыл: 15 000 ₸, үш кітап сыйға";
const description = "Компанияны SAPNUM-да бір жыл орналастыру және SAPNUM академиясында бір жыл: 15 000 ₸. Үш кітап сыйға. Сатып алушылар 15 млн ₸-ге дейінгі бизнес-грантқа жоба ұсына алады. Kaspi арқылы төлеуге, 12 айға бөліп төлеуге немесе Freedom Bank арқылы 100% төлеуге болады.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${company.site}/kz/promo` },
  openGraph: { title, description, type: "website", locale: "kk_KZ", url: `${company.site}/kz/promo` },
};

export default function Page() {
  return <PromoPage lang="kk" />;
}
