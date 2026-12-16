import Link from "next/link";
import { Activity, Bot, Building2, CreditCard, Headphones, Laptop, Smartphone, Speaker, Tablet, Watch } from "lucide-react";
import { promo } from "@/config/promo";
import { publicStats } from "@/lib/promo-db";
import { leftText, num } from "@/lib/promo-text";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

type Lang = "ru" | "kk";

const icons = { phone: Smartphone, laptop: Laptop, tablet: Tablet, watch: Watch, headphones: Headphones, vacuum: Bot, speaker: Speaker, band: Activity, card: CreditCard };

const content = {
  ru: {
    kicker: "Айбар Абилов · ÖZGERIM",
    title: "Купи книгу — участвуй в розыгрыше квартиры в Астане",
    lead: "Книга «Тетрадь в клетку». В пакете: книга, год SAPNUM и доступ в академию.",
    buy: "Купить книгу",
    cabinet: "Личный кабинет",
    bookHref: "/book",
    mainKicker: "Главный приз",
    mainTitle: "1-комнатная квартира от 35 м² на левом берегу Астаны",
    mainText: "Есиль или Нура, с ремонтом, без обременений. Разыгрывается при продаже 5 000 книг до 01.05.2027.",
    mainElse: "Если порог не набран — запасной главный приз 1 200 000 ₸.",
    prizesTitle: "30 поощрительных призов",
    pcs: "шт.",
    datesTitle: "Даты",
    dates: [["до 01.05.2027", "Покупки"], ["12.05.2027", "Розыгрыш мелких призов"], ["12.05.2027", "Розыгрыш главного приза"]],
    howTitle: "Как участвовать",
    steps: [
      { title: "Купи книгу", text: "Каждый оплаченный заказ даёт номер участника: 3 книги — 3 номера." },
      { title: "Получи личный промокод", text: "Он придёт вместе с кодом входа в личный кабинет." },
      { title: "Пригласи друзей", text: "Каждый друг, купивший по твоему коду, даёт тебе ещё один номер." },
    ],
    topTitle: "Топ-10 по приглашённым",
    topEmpty: "Пока никто никого не пригласил. Первое место свободно.",
    topPrize: "Отдельный приз лидерам:",
    topPrizeSoon: "объявим позже.",
    friends: "приглашено",
    fairTitle: "Честность",
    fair: [
      "Розыгрыш идёт в прямом эфире Instagram @ozgerim_, победителей выбирает random.org.",
      "До эфира публикуется реестр: номер участника и последние 4 цифры телефона.",
      "Главный приз разыгрывается при нотариусе или свидетелях.",
    ],
    registry: "Реестр участников",
    winnersTitle: "Победители",
    winnersEmpty: "Имена появятся после розыгрыша 12 мая 2027 года.",
    rules: "Правила акции",
    rulesHref: "/promo/rules",
    meta: "Акция не организована и не спонсируется Meta Platforms, Inc. (Instagram, Facebook).",
    questions: "Вопросы:",
  },
  kk: {
    kicker: "Айбар Әбілов · ÖZGERIM",
    title: "Кітап сатып ал — Астанадағы пәтер ұтысына қатыс",
    lead: "«Торкөз дәптер» кітабы. Топтамада: кітап, SAPNUM-ға бір жыл және академияға қолжетімділік.",
    buy: "Кітап сатып алу",
    cabinet: "Жеке кабинет",
    bookHref: "/kz/book",
    mainKicker: "Бас жүлде",
    mainTitle: "Астананың сол жағалауындағы ауданы 35 м²-ден басталатын бір бөлмелі пәтер",
    mainText: "Есіл немесе Нұра ауданы, жөндеуі бар, ауыртпалықсыз. 01.05.2027 дейін 5 000 кітап сатылса, ойнатылады.",
    mainElse: "Межеге жетпесе — қосымша бас жүлде 1 200 000 ₸.",
    prizesTitle: "30 ынталандыру жүлдесі",
    pcs: "дана",
    datesTitle: "Мерзімдер",
    dates: [["01.05.2027 дейін", "Сатып алу"], ["12.05.2027", "Ұсақ жүлделер ойыны"], ["12.05.2027", "Бас жүлде ойыны"]],
    howTitle: "Қалай қатысуға болады",
    steps: [
      { title: "Кітап сатып ал", text: "Төленген әр тапсырыс қатысушы нөмірін береді: 3 кітап — 3 нөмір." },
      { title: "Жеке промокод ал", text: "Ол жеке кабинетке кіру кодымен бірге келеді." },
      { title: "Достарыңды шақыр", text: "Сенің кодыңмен кітап алған әр дос саған тағы бір нөмір қосады." },
    ],
    topTitle: "Шақырғандар бойынша үздік 10",
    topEmpty: "Әзірге ешкім шақырған жоқ. Бірінші орын бос.",
    topPrize: "Көшбасшыларға бөлек жүлде:",
    topPrizeSoon: "кейін хабарлаймыз.",
    friends: "шақырылды",
    fairTitle: "Әділдік",
    fair: [
      "Ұтыс ойыны Instagram @ozgerim_ тікелей эфирінде өтеді, жеңімпаздарды random.org таңдайды.",
      "Эфирге дейін тізілім жарияланады: қатысушы нөмірі және телефонның соңғы 4 цифры.",
      "Бас жүлде нотариустың немесе куәгерлердің қатысуымен ойнатылады.",
    ],
    registry: "Қатысушылар тізілімі",
    winnersTitle: "Жеңімпаздар",
    winnersEmpty: "Есімдер 2027 жылғы 12 мамырдағы ойыннан кейін шығады.",
    rules: "Акция ережелері",
    rulesHref: "/kz/promo/rules",
    meta: "Акцияны Meta Platforms, Inc. (Instagram, Facebook) ұйымдастырмайды және демеушілік етпейді.",
    questions: "Сұрақтар:",
  },
};

export async function PromoPage({ lang = "ru" }: { lang?: Lang }) {
  const t = content[lang];
  const stats = await publicStats();
  const sold = stats?.sold;
  const percent = Math.min(100, ((sold ?? 0) / promo.goal) * 100);
  const top = stats?.top ?? [];

  return (
    <>
      <Header lang={lang} />
      <main id="main" lang={lang} className="promo">
        <section className="section--deep promo__hero">
          <div className="wrap">
            <p className="small promo__kicker">{t.kicker}</p>
            <h1 className="h1 promo__title">{t.title}</h1>
            <p className="body promo__lead">{t.lead}</p>

            {sold !== undefined && (
              <div className="promo__counter">
                <p className="h3">{leftText(lang, sold)}</p>
                <div className="promo__bar" role="progressbar" aria-label={leftText(lang, sold)} aria-valuemin={0} aria-valuemax={promo.goal} aria-valuenow={Math.min(sold, promo.goal)}>
                  <span style={{ width: `${percent}%` }} />
                </div>
              </div>
            )}

            <div className="promo__actions">
              <Link href={t.bookHref} className="pill">{t.buy}</Link>
              <Link href="/promo/cabinet" className="pill">{t.cabinet}</Link>
            </div>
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

        <section className="section section--soft">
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
            <div className="promo__actions">
              <Link href={t.bookHref} className="pill">{t.buy}</Link>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="wrap promo__cols">
            <div>
              <h2 className="h2">{t.topTitle}</h2>
              {top.length ? (
                <ol className="promo__top">
                  {top.map((r, i) => (
                    <li key={i}>
                      <span>{i + 1}. {r.name}</span>
                      <span className="small">{t.friends}: {num(r.friends)}</span>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="body promo__gap">{t.topEmpty}</p>
              )}
              <p className="small promo__gap">{t.topPrize} {promo.leaderPrize[lang] || t.topPrizeSoon}</p>
            </div>
            <div>
              <h2 className="h2">{t.fairTitle}</h2>
              <ul className="promo__fair">
                {t.fair.map((f) => (
                  <li key={f} className="small">{f}</li>
                ))}
              </ul>
              {stats?.registry_public ? <Link href="/promo/registry" className="pill promo__gap">{t.registry}</Link> : null}
            </div>
          </div>
        </section>

        <section className="section section--soft">
          <div className="wrap">
            <h2 className="h2">{t.winnersTitle}</h2>
            {promo.winners.length ? (
              <ul className="promo__top">
                {promo.winners.map((w) => (
                  <li key={`${w.prize}-${w.number}`}>
                    <span>{w.prize}</span>
                    <span className="small">{w.name} · № {w.number}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="body promo__gap">{t.winnersEmpty}</p>
            )}
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <div className="promo__actions">
              <Link href={t.bookHref} className="pill">{t.buy}</Link>
              <Link href={t.rulesHref} className="pill">{t.rules}</Link>
            </div>
            <p className="promo__meta">
              {t.meta} {t.questions}{" "}
              <a href="https://wa.me/77753928056" target="_blank" rel="noopener noreferrer">wa.me/77753928056</a>
            </p>
          </div>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
