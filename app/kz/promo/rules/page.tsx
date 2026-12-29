import type { Metadata } from "next";
import { company } from "@/lib/data";
import { PromoRules } from "@/components/promo-rules";

export const metadata: Metadata = {
  title: "«Жеті жоба» байқауының ережелері",
  alternates: { canonical: `${company.site}/kz/promo/rules` },
};

export default function Page() {
  return <PromoRules lang="kk" />;
}
