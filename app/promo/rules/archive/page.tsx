import type { Metadata } from "next";
import { company } from "@/lib/data";
import { PromoRules } from "@/components/promo-rules";

export const metadata: Metadata = {
  title: "Архив: правила акции «Розыгрыш ÖZGERIM»",
  robots: { index: false, follow: false },
  alternates: { canonical: `${company.site}/promo/rules/archive` },
};

export default function Page() {
  return <PromoRules lang="ru" archive />;
}
