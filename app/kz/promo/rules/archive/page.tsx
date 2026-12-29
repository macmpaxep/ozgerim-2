import type { Metadata } from "next";
import { company } from "@/lib/data";
import { PromoRules } from "@/components/promo-rules";

export const metadata: Metadata = {
  title: "Мұрағат: «ÖZGERIM ұтыс ойыны» акциясының ережелері",
  robots: { index: false, follow: false },
  alternates: { canonical: `${company.site}/kz/promo/rules/archive` },
};

export default function Page() {
  return <PromoRules lang="kk" archive />;
}
