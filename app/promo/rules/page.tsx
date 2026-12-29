import type { Metadata } from "next";
import { company } from "@/lib/data";
import { PromoRules } from "@/components/promo-rules";

export const metadata: Metadata = {
  title: "Правила конкурса «Семь проектов»",
  alternates: { canonical: `${company.site}/promo/rules` },
};

export default function Page() {
  return <PromoRules lang="ru" />;
}
