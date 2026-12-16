import type { Metadata } from "next";
import { company } from "@/lib/data";
import { PromoPage } from "@/components/promo";

const title = "Астанадағы пәтер ұтысы";
const description = "«Торкөз дәптер» кітабын сатып алып, ұтыс ойынына қатысыңыз: Астананың сол жағалауындағы пәтер және тағы 30 жүлде.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${company.site}/kz/promo` },
  openGraph: { title, description, type: "website", locale: "kk_KZ", url: `${company.site}/kz/promo` },
};

export default function Page() {
  return <PromoPage lang="kk" />;
}
