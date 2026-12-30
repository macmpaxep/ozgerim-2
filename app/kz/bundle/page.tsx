import type { Metadata } from "next";
import { company } from "@/lib/data";
import { BundlePage } from "@/components/bundle";

const title = "Кәсіпкерлерге арналған үш кітап топтамасы — 15 000 ₸";
const description =
  "«Тетрадь в клетку», «Бог и ментальность бизнесмена», «Код денег номадов» кітаптары, компанияңыздың SAPNUM-да бір жыл орналасуы және SAPNUM академиясында бір жыл. 15 000 ₸, кітаптарды Қазақстан бойынша жеткіземіз, Kaspi арқылы 12 айға бөліп төлеуге болады.";

export const metadata: Metadata = {
  title: "Кәсіпкерлерге арналған үш кітап топтамасы",
  description,
  alternates: { canonical: `${company.site}/kz/bundle` },
  openGraph: {
    title,
    description,
    type: "website",
    locale: "kk_KZ",
    url: `${company.site}/kz/bundle`,
    images: [{ url: "/images/bundle/og.jpg", width: 1200, height: 630, alt: "Топтамадағы үш кітап" }],
  },
};

export default function Page() {
  return <BundlePage lang="kk" />;
}
