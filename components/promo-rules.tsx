import Link from "next/link";
import { promo } from "@/config/promo";
import { contestRules } from "@/config/contest";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

const t = {
  ru: { title: "Правила рекламной акции «Розыгрыш ÖZGERIM»", toc: "Разделы", back: "← К комплекту", href: "/promo", note: "Архив. Правила розыгрыша, действовали с 16.12.2026 по 29.12.2026. Розыгрыш снят с сайта, новые покупки в нём не участвуют." },
  kk: { title: "«ÖZGERIM ұтыс ойыны» жарнамалық акциясының ережелері", toc: "Бөлімдер", back: "← Топтамаға", href: "/kz/promo", note: "Мұрағат. Ұтыс ойынының ережелері 16.12.2026 бастап 29.12.2026 дейін қолданылды. Ұтыс ойыны сайттан алынды, жаңа сатып алулар оған қатыспайды." },
};

const contest = {
  ru: { title: "Правила конкурса «Проекты SAPNUM»", toc: "Разделы", back: "← К комплекту", href: "/promo", note: "Победителей выбирают венчурные эксперты по баллам." },
  kk: { title: "«SAPNUM жобалары» байқауының ережелері", toc: "Бөлімдер", back: "← Топтамаға", href: "/kz/promo", note: "Жеңімпаздарды венчурлік сарапшылар ұпай бойынша таңдайды." },
};

// archive: старые правила розыгрыша; без него: правила конкурса проектов.
export function PromoRules({ lang = "ru", archive = false }: { lang?: "ru" | "kk"; archive?: boolean }) {
  const l = (archive ? t : contest)[lang];
  const rules = (archive ? promo.rules : contestRules)[lang];
  return (
    <>
      <Header lang={lang} action={archive ? undefined : { href: l.href, label: l.back.replace("← ", "") }} />
      <main id="main" lang={lang} className="promo">
        <section className="section--deep promo__hero">
          <div className="wrap">
            <Link href={l.href} className="small promo__kicker">{l.back}</Link>
            <h1 className="h2 promo__title">{l.title}</h1>
            <p className="body promo__gap">{l.note}</p>
          </div>
        </section>
        <section className="section">
          <div className="wrap rules">
            <nav className="rules__toc" aria-label={l.toc}>
              {rules.map((r, i) => (
                <a key={r.title} href={`#p${i + 1}`}>{r.title}</a>
              ))}
            </nav>
            <div className="rules__body">
              {rules.map((r, i) => (
                <section key={r.title} id={`p${i + 1}`}>
                  <h2 className="h3">{r.title}</h2>
                  <p>{r.text}</p>
                </section>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer lang={lang} hideDirections={!archive} />
    </>
  );
}
