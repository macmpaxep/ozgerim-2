import Link from "next/link";
import { Activity, Bot, Building2, CreditCard, Headphones, Laptop, Smartphone, Speaker, Tablet, Watch } from "lucide-react";
import { promo } from "@/config/promo";
import registry from "@/config/registry.json";
import rankingData from "@/config/ranking.json";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

type Lang = "ru" | "kk";

const ranking = rankingData as { name: string; friends: number }[];

const icons = { phone: Smartphone, laptop: Laptop, tablet: Tablet, watch: Watch, headphones: Headphones, vacuum: Bot, speaker: Speaker, band: Activity, card: CreditCard };

const content = {
  ru: {
    kicker: "ÖZGERIM",
    title: "Три книги, SAPNUM и академия — 27 000 ₸",
    lead: "Бонус для покупателей: 5 000 000 ₸ на первый взнос за свою квартиру и ещё 30 призов",
    buy: "Купить комплект",
    bookHref: "/book",
    kitTitle: "Комплект за 27 000 ₸",
    kitSeparate: "по отдельности — от 600 000 ₸",
    kit: [
      { title: "«Тетрадь в клетку»", text: "Роман, который дядя и племянник Абиловы написали вместе." },
      { title: "«Бог и ментальность бизнесмена»", text: "Айбар Абилов.", href: "/books/god-and-businessman", link: "ozgerim.com/books/god-and-businessman" },
      { title: "«Код денег номадов»", text: "Айбар Абилов.", href: "/books/nomad-money-code", link: "ozgerim.com/books/nomad-money-code" },
      { title: "Год размещения компании на SAPNUM", text: "Профиль вашей компании на международной платформе." },
      { title: "Год в академии SAPNUM", text: "Обучение бизнесу по методике Айбара Абилова." },
    ],
    bonusKicker: "Бонус для покупателей",
    mainKicker: "Главный приз",
    mainTitle: "5 000 000 ₸ на покупку жилья",
    mainText: "Первый взнос за свою квартиру. Деньги перечисляются на банковский счёт победителя.",
    prizesTitle: "30 поощрительных призов",
    pcs: "шт.",
    datesTitle: "Даты",
    dates: [["до 01.05.2027", "Покупки"], ["12.05.2027", "Розыгрыш в прямом эфире"]],
    howTitle: "Как участвовать",
    steps: [
      { title: "Купите комплект", text: "Один оплаченный комплект — один ID участника (идентификатор, который присваивается оплаченному заказу). 2 комплекта — 2 ID." },
      { title: "Получите личный промокод", text: "Менеджер пришлёт его и ссылку для друзей после оплаты." },
      { title: "Пригласите друзей", text: "+1 ID за каждого друга с оплаченным заказом. Топ-10 пригласивших (от 3 покупок) получают AirPods 4." },
    ],
    fairTitle: "Прозрачность",
    fair: [
      "До эфира публикуется реестр: ID участника и последние 4 цифры телефона.",
      "Розыгрыш идёт в прямом эфире Instagram @ozgerim_ с записью. Победителей выбирает независимый генератор случайных чисел.",
      "Вручение призов снимаем на видео и публикуем.",
    ],
    registry: "Реестр участников",
    rankingTitle: "Рейтинг приглашений",
    rankingUnit: "друзей с оплаченным комплектом",
    rankingNote: "Топ-10 пригласивших (от 3 покупок) получают AirPods 4.",
    winnersTitle: "Победители",
    rules: "Правила акции",
    rulesHref: "/promo/rules",
    meta: "Instagram и Meta не являются организаторами акции.",
  },
  kk: {
    kicker: "ÖZGERIM",
    title: "Үш кітап, SAPNUM және академия — 27 000 ₸",
    lead: "Сатып алушыларға бонус: өз пәтеріңіздің алғашқы жарнасына 5 000 000 ₸ және тағы 30 жүлде",
    buy: "Топтаманы сатып алу",
    bookHref: "/kz/book",
    kitTitle: "Топтама — 27 000 ₸",
    kitSeparate: "бөлек — 600 000 ₸-ден бастап",
    kit: [
      { title: "«Торкөз дәптер»", text: "Қаныш Әбілов пен Айбар Әбілов бірге жазған роман." },
      { title: "«Құдай және кәсіпкердің менталитеті»", text: "Айбар Әбілов.", href: "/kz/books/god-and-businessman", link: "ozgerim.com/kz/books/god-and-businessman" },
      { title: "«Көшпенділердің ақша коды»", text: "Айбар Әбілов.", href: "/kz/books/nomad-money-code", link: "ozgerim.com/kz/books/nomad-money-code" },
      { title: "Компанияның SAPNUM-да бір жыл орналасуы", text: "Компанияңыздың халықаралық платформадағы профилі." },
      { title: "SAPNUM академиясында бір жыл", text: "Айбар Әбіловтің әдістемесі бойынша бизнесті оқыту." },
    ],
    bonusKicker: "Сатып алушыларға бонус",
    mainKicker: "Бас жүлде",
    mainTitle: "Тұрғын үй сатып алуға 5 000 000 ₸",
    mainText: "Өз пәтеріңіздің алғашқы жарнасы. Ақша жеңімпаздың банк шотына аударылады.",
    prizesTitle: "30 көтермелеу жүлдесі",
    pcs: "дана",
    datesTitle: "Мерзімдер",
    dates: [["01.05.2027 дейін", "Сатып алу"], ["12.05.2027", "Тікелей эфирдегі ойын"]],
    howTitle: "Қалай қатысуға болады",
    steps: [
      { title: "Топтаманы сатып алыңыз", text: "Төленген бір топтама — бір қатысушы ID (төленген тапсырысқа берілетін идентификатор). 2 топтама — 2 ID." },
      { title: "Жеке промокод алыңыз", text: "Төлемнен кейін оны және достарға арналған сілтемені менеджер жібереді." },
      { title: "Достарыңызды шақырыңыз", text: "Төленген тапсырысы бар әр дос үшін +1 ID. Ең көп шақырған 10 адам (кемінде 3 сатып алу) AirPods 4 алады." },
    ],
    fairTitle: "Ашықтық",
    fair: [
      "Эфирге дейін тізілім жарияланады: қатысушы ID және телефонның соңғы 4 цифры.",
      "Ойын Instagram @ozgerim_ тікелей эфирінде жазбамен өтеді. Жеңімпаздарды тәуелсіз кездейсоқ сандар генераторы таңдайды.",
      "Жүлдені тапсыруды бейнеге түсіріп, жариялаймыз.",
    ],
    registry: "Қатысушылар тізілімі",
    rankingTitle: "Шақырулар рейтингі",
    rankingUnit: "төленген топтамасы бар дос",
    rankingNote: "Ең көп шақырған 10 адам (кемінде 3 сатып алу) AirPods 4 алады.",
    winnersTitle: "Жеңімпаздар",
    rules: "Акция ережелері",
    rulesHref: "/kz/promo/rules",
    meta: "Instagram мен Meta акцияның ұйымдастырушылары емес.",
  },
};

export function PromoPage({ lang = "ru" }: { lang?: Lang }) {
  const t = content[lang];

  return (
    <>
      <Header lang={lang} />
      <main id="main" lang={lang} className="promo">
        <section className="section--deep promo__hero">
          <div className="wrap">
            <p className="small promo__kicker">{t.kicker}</p>
            <h1 className="h1 promo__title">{t.title}</h1>
            <p className="body promo__lead">{t.lead}</p>
            <div className="promo__actions">
              <Link href={t.bookHref} className="pill">{t.buy}</Link>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <h2 className="h2">{t.kitTitle}</h2>
            <p className="body promo__gap">{t.kitSeparate}</p>
            <ul className="promo__fair">
              {t.kit.map((k) => (
                <li key={k.title} className="small">
                  <b>{k.title}</b> {k.text}
                  {k.href ? (
                    <>
                      {" "}
                      <Link href={k.href}>{k.link}</Link>
                    </>
                  ) : null}
                </li>
              ))}
            </ul>
            <div className="promo__actions">
              <Link href={t.bookHref} className="pill">{t.buy}</Link>
            </div>
          </div>
        </section>

        <section className="section section--soft">
          <div className="wrap">
            <article className="promo__main">
              <Building2 size={40} strokeWidth={1.25} aria-hidden />
              <div>
                <p className="small">{t.bonusKicker} · {t.mainKicker}</p>
                <h2 className="h2">{t.mainTitle}</h2>
                <p className="body">{t.mainText}</p>
              </div>
            </article>

            <h2 className="h2 promo__subtitle">{t.prizesTitle}</h2>
            <ul className="promo__prizes">
              {promo.prizes.map((p) => {
                const Icon = icons[p.icon as keyof typeof icons] ?? CreditCard;
                return (
                  <li key={p.ru}>
                    <Icon size={32} strokeWidth={1.25} aria-hidden />
                    <span>{p[lang]}</span>
                    <span className="small">{p.count} {t.pcs}</span>
                  </li>
                );
              })}
            </ul>

            <h2 className="h2 promo__subtitle">{t.datesTitle}</h2>
            <ul className="promo__dates">
              {t.dates.map(([date, label]) => (
                <li key={label}>
                  <b>{date}</b>
                  <span className="small">{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <h2 className="h2">{t.howTitle}</h2>
            <ol className="promo__steps">
              {t.steps.map((s, i) => (
                <li key={s.title}>
                  <span className="promo__no">{i + 1}</span>
                  <h3 className="h3">{s.title}</h3>
                  <p className="small">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section section--soft">
          <div className="wrap">
            <div>
              <h2 className="h2">{t.fairTitle}</h2>
              <ul className="promo__fair">
                {t.fair.map((f) => (
                  <li key={f} className="small">{f}</li>
                ))}
              </ul>
              {registry.length ? <Link href="/promo/registry" className="pill promo__gap">{t.registry}</Link> : null}
            </div>
            {ranking.length ? (
              <>
                <h2 className="h2 promo__subtitle">{t.rankingTitle}</h2>
                <p className="small promo__gap">{t.rankingNote}</p>
                <ol className="promo__top">
                  {ranking.map((r, i) => (
                    <li key={`${r.name}-${i}`}>
                      <span>{i + 1}. {r.name}</span>
                      <span className="small">{r.friends} {t.rankingUnit}</span>
                    </li>
                  ))}
                </ol>
              </>
            ) : null}
            {promo.winners.length ? (
              <>
                <h2 className="h2 promo__subtitle">{t.winnersTitle}</h2>
                <ul className="promo__top">
                  {promo.winners.map((w) => (
                    <li key={`${w.prize}-${w.id}`}>
                      <span>{w.prize}</span>
                      <span className="small">{w.name} · ID {w.id}</span>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <div className="promo__actions">
              <Link href={t.rulesHref} className="pill">{t.rules}</Link>
            </div>
            <p className="promo__meta">{t.meta}</p>
          </div>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
