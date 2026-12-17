import Link from "next/link";
import { promo } from "@/config/promo";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

const t = {
  ru: { title: "Правила рекламной акции «Розыгрыш ÖZGERIM»", toc: "Разделы", back: "← К розыгрышу", href: "/promo" },
  kk: { title: "«ÖZGERIM ұтыс ойыны» жарнамалық акциясының ережелері", toc: "Бөлімдер", back: "← Ұтыс ойынына", href: "/kz/promo" },
};

export function PromoRules({ lang = "ru" }: { lang?: "ru" | "kk" }) {
  const l = t[lang];
  return (
    <>
      <Header lang={lang} />
      <main id="main" lang={lang} className="promo">
        <section className="section--deep promo__hero">
          <div className="wrap">
            <Link href={l.href} className="small promo__kicker">{l.back}</Link>
            <h1 className="h2 promo__title">{l.title}</h1>
          </div>
        </section>
        <section className="section">
          <div className="wrap rules">
            <nav className="rules__toc" aria-label={l.toc}>
              {promo.rules[lang].map((r, i) => (
                <a key={r.title} href={`#p${i + 1}`}>{r.title}</a>
              ))}
            </nav>
            <div className="rules__body">
              {promo.rules[lang].map((r, i) => (
                <section key={r.title} id={`p${i + 1}`}>
                  <h2 className="h3">{r.title}</h2>
                  <p>{r.text}</p>
                </section>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
