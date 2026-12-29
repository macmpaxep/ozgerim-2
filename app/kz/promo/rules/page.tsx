import type { Metadata } from "next";
import { company } from "@/lib/data";
import { PromoRules } from "@/components/promo-rules";

export const metadata: Metadata = {
  title: "«SAPNUM жобалары» байқауының ережелері",
  alternates: { canonical: `${company.site}/kz/promo/rules` },
};

export default function Page() {
  return <PromoRules lang="kk" />;
}
