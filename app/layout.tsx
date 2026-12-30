import type { Metadata, Viewport } from "next";
import { Onest } from "next/font/google";
import "./globals.css";
import { company } from "@/lib/data";
import { MetaPixel } from "@/components/meta-pixel";
import { TestModeBadge } from "@/components/test-mode-badge";
import { RefCapture } from "@/components/ref-capture";

const sans = Onest({
  variable: "--font-sans",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(company.site),
  title: {
    default: "Özgerim Holding — инвестиционный холдинг: финансы, IT, медиа",
    template: "%s · Özgerim Holding",
  },
  description:
    "Özgerim Holding: хедж-фонд, венчурные инвестиции, IT, медиаиздания, недвижимость и благотворительность.",
  openGraph: {
    title: "Özgerim Holding",
    description: "Хедж-фонд, венчурные инвестиции, IT, медиаиздания, недвижимость и благотворительность.",
    type: "website",
    locale: "ru_RU",
  },
};

export const viewport: Viewport = {
  themeColor: "#173545",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={sans.variable}>
      <body>
        <a href="#main" className="skip">
          К содержанию
        </a>
        {children}
        <MetaPixel />
        <RefCapture />
        <TestModeBadge />
      </body>
    </html>
  );
}
