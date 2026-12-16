import Link from "next/link";
import { Activity, Bot, Building2, ChevronDown, CreditCard, Headphones, Laptop, Smartphone, Speaker, Tablet, Watch } from "lucide-react";
import { promo } from "@/config/promo";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { TrackedLink } from "@/components/tracked";

type Lang = "ru" | "kk";

const num = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
const left = Math.max(0, promo.goal - promo.sold);
const percent = Math.min(100, Math.round((promo.sold / promo.goal) * 100));

// «Осталась 1 книга», «Осталось 2 книги», «Осталось 5 книг»
function leftRu() {
  const form = new Intl.PluralRules("ru-RU").select(left);
  if (form === "one") return `Осталась ${num(left)} книга до розыгрыша`;
  return `Осталось ${num(left)} ${form === "few" ? "книги" : "книг"} до розыгрыша`;
}

// Порядок значков совпадает с порядком призов и количеств.
const icons = [Smartphone, Laptop, Tablet, Smartphone, Watch, Headphones, Bot, Speaker, Activity, CreditCard];
const counts = [1, 1, 1, 2, 2, 3, 2, 3, 5, 10];

const content = {
  ru: {
    kicker: "Айбар Абилов · ÖZGERIM",
    title: "Купи книгу — участвуй в розыгрыше квартиры в Астане",
    lead: "Книга «Тетрадь в клетку». Каждая оплаченная книга даёт один номер участника.",
    left: left > 0 ? leftRu() : "5 000 книг проданы — разыгрываем квартиру",
    sold: `Продано ${num(promo.sold)} из ${num(promo.goal)}`,
    dates: "Покупки с 16 декабря 2026 по 1 мая 2027. Розыгрыш 12 мая 2027.",
    mainKicker: "Главный приз",
    mainTitle: "Однокомнатная квартира на левом берегу Астаны",
    mainText: `Разыгрывается при продаже ${num(promo.goal)} книг.`,
    mainElse: "Если порог не набран — денежный приз 1 200 000 ₸.",
    prizesTitle: "Ещё 30 призов",
    prizes: ["iPhone 17 256 ГБ", "MacBook Air", "iPad 11″", "Samsung Galaxy A56", "Apple Watch SE", "AirPods 4", "Робот-пылесос Xiaomi", "Колонка JBL Flip", "Фитнес-браслет Xiaomi", "Сертификат Kaspi 10 000 ₸"],
    pcs: "шт.",
    howTitle: "Как участвовать",
    steps: [
      { title: "Купите книгу", text: "«Тетрадь в клетку», с доставкой по Казахстану." },
      { title: "Получите номер участника", text: "Номер вашего заказа и есть номер участника." },
      { title: "Смотрите итоги", text: "Прямой эфир в Instagram" },
    ],
    buy: "Купить книгу",
    wa: "Заказать в WhatsApp",
    waMessage: "Здравствуйте! Хочу купить книгу «Тетрадь в клетку» и участвовать в розыгрыше.",
    bookHref: "/book",
    rulesTitle: "Правила розыгрыша",
    rulesStub: "Здесь будет текст правил розыгрыша.",
    meta: "Meta (Instagram, Facebook) не является организатором розыгрыша и не связана с ним.",
  },
  kk: {
    kicker: "Айбар Әбілов · ÖZGERIM",
    title: "Кітап сатып ал — Астанадағы пәтер ұтысына қатыс",
    lead: "«Торкөз дәптер» кітабы. Төленген әр кітапқа бір қатысушы нөмірі беріледі.",
    left: left > 0 ? `Ұтыс ойынына дейін ${num(left)} кітап қалды` : "5 000 кітап сатылды — пәтерді ойнатамыз",
    sold: `${num(promo.goal)} кітаптың ${num(promo.sold)} данасы сатылды`,
    dates: "Сатып алу: 2026 жылғы 16 желтоқсаннан 2027 жылғы 1 мамырға дейін. Ұтыс ойыны 2027 жылғы 12 мамырда.",
    mainKicker: "Бас жүлде",
    mainTitle: "Астананың сол жағалауындағы бір бөлмелі пәтер",
    mainText: `${num(promo.goal)} кітап сатылғанда ойнатылады.`,
    mainElse: "Бұл межеге жетпесе — 1 200 000 ₸ ақшалай жүлде.",
    prizesTitle: "Тағы 30 жүлде",
    prizes: ["iPhone 17 256 ГБ", "MacBook Air", "iPad 11″", "Samsung Galaxy A56", "Apple Watch SE", "AirPods 4", "Xiaomi робот-шаңсорғышы", "JBL Flip колонкасы", "Xiaomi фитнес-білезігі", "10 000 ₸ Kaspi сертификаты"],
    pcs: "дана",
    howTitle: "Қалай қатысуға болады",
    steps: [
      { title: "Кітапты сатып алыңыз", text: "«Торкөз дәптер», Қазақстан бойынша жеткізумен." },
      { title: "Қатысушы нөмірін алыңыз", text: "Тапсырыс нөміріңіз — қатысушы нөміріңіз." },
      { title: "Қорытындыны көріңіз", text: "Тікелей эфир Instagram желісінде:" },
    ],
    buy: "Кітап сатып алу",
    wa: "WhatsApp арқылы тапсырыс беру",
    waMessage: "Сәлеметсіз бе! «Торкөз дәптер» кітабын сатып алып, ұтыс ойынына қатысқым келеді.",
    bookHref: "/kz/book",
    rulesTitle: "Ұтыс ойынының ережелері",
    rulesStub: "Мұнда ұтыс ойынының ережелері жазылады.",
    meta: "Meta (Instagram, Facebook) бұл ұтыс ойынының ұйымдастырушысы емес және оған ешқандай қатысы жоқ.",
  },
};

export function PromoPage({ lang = "ru" }: { lang?: Lang }) {
  const t = content[lang];
  const waUrl = `https://wa.me/77753928056?text=${encodeURIComponent(t.waMessage)}`;
  const rules = promo.rules[lang];

  const actions = (
    <div className="promo__actions">
      <Link href={t.bookHref} className="pill">{t.buy}</Link>
      <TrackedLink event="Contact" withValue={false} href={waUrl} target="_blank" rel="noopener noreferrer" className="pill">
        {t.wa}
      </TrackedLink>
    </div>
  );

  return (
    <>
      <Header lang={lang} />
      <main id="main" lang={lang} className="promo">
        <section className="section--deep promo__hero">
          <div className="wrap">
            <p className="small promo__kicker">{t.kicker}</p>
            <h1 className="h1 promo__title">{t.title}</h1>
            <p className="body promo__lead">{t.lead}</p>

            <div className="promo__counter">
              <p className="h3">{t.left}</p>
              <div className="promo__bar" role="progressbar" aria-label={t.sold} aria-valuemin={0} aria-valuemax={promo.goal} aria-valuenow={Math.min(promo.sold, promo.goal)}>
                <span style={{ width: `${percent}%` }} />
              </div>
              <p className="small">{t.sold}</p>
              <p className="small">{t.dates}</p>
            </div>

            {actions}
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <article className="promo__main">
              <Building2 size={40} strokeWidth={1.25} aria-hidden />
              <div>
                <p className="small">{t.mainKicker}</p>
                <h2 className="h2">{t.mainTitle}</h2>
                <p className="body">{t.mainText}</p>
                <p className="promo__else">{t.mainElse}</p>
              </div>
            </article>

            <h2 className="h2 promo__subtitle">{t.prizesTitle}</h2>
            <ul className="promo__prizes">
              {t.prizes.map((p, i) => {
                const Icon = icons[i];
                return (
                  <li key={p}>
                    <Icon size={32} strokeWidth={1.25} aria-hidden />
                    <span>{p}</span>
                    <span className="small">{counts[i]} {t.pcs}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section className="section section--soft">
          <div className="wrap">
            <h2 className="h2">{t.howTitle}</h2>
            <ol className="promo__steps">
              {t.steps.map((s, i) => (
                <li key={s.title}>
                  <span className="promo__no">{i + 1}</span>
                  <h3 className="h3">{s.title}</h3>
                  <p className="small">
                    {s.text}
                    {i === 2 ? (
                      <>
                        {" "}
                        <a href="https://www.instagram.com/ozgerim_/" target="_blank" rel="noopener noreferrer">@ozgerim_</a>
                      </>
                    ) : null}
                  </p>
                </li>
              ))}
            </ol>
            {actions}
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <details className="promo__rules">
              <summary>
                <span className="h3">{t.rulesTitle}</span>
                <ChevronDown size={22} strokeWidth={1.5} aria-hidden />
              </summary>
              {(rules.length ? rules : [t.rulesStub]).map((r) => (
                <p key={r} className="small">{r}</p>
              ))}
            </details>
            <p className="promo__meta">{t.meta}</p>
          </div>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
