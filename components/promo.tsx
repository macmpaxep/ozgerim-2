import Image from "next/image";
import Link from "next/link";
import { Source_Serif_4 } from "next/font/google";
import { Activity, Bot, CreditCard, Headphones, Laptop, Smartphone, Speaker, Tablet, Watch } from "lucide-react";
import { promo } from "@/config/promo";
import registry from "@/config/registry.json";
import rankingData from "@/config/ranking.json";
import { book, company } from "@/lib/data";
import { getCatalogBook, booksAuthor } from "@/lib/books";
import { booksAuthorKz, getCatalogBookKz, tetradKz } from "@/lib/books-kz";
import { BUNDLE_PRICE, BUNDLE_SEPARATE_FROM, formatTenge } from "@/lib/offer";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { TrackBookView } from "@/components/tracked";

type Lang = "ru" | "kk";

const ranking = rankingData as { name: string; friends: number }[];

// Редакционная антиква для заголовков и крупных цифр. Подключается только на страницах акции.
const serif = Source_Serif_4({
  variable: "--font-serif",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["400", "500"],
  display: "swap",
});

const icons = { phone: Smartphone, laptop: Laptop, tablet: Tablet, watch: Watch, headphones: Headphones, vacuum: Bot, speaker: Speaker, band: Activity, card: CreditCard };

const price = formatTenge(BUNDLE_PRICE);
const separate = formatTenge(BUNDLE_SEPARATE_FROM);
const mainPrize = formatTenge(promo.mainPrize);

const content = {
  ru: {
    kicker: "Издательство ÖZGERIM",
    titleMain: "Три книги, SAPNUM и академия",
    lead: `Бонус для покупателей: ${mainPrize} на запуск или развитие своего дела и ещё 30 призов`,
    facts: ["3 книги", "Год размещения компании на SAPNUM", "Год в академии SAPNUM"],
    separate: `по отдельности — от ${separate}`,
    installment: "Можно в рассрочку Kaspi на 12 месяцев",
    pay: [
      { title: "Оплата через Kaspi", text: "Напишите нам в WhatsApp, и мы оформим заказ." },
      { title: "Рассрочка на 12 месяцев", text: "Комплект можно оплатить в рассрочку Kaspi на 12 месяцев." },
    ],
    buy: "Купить комплект",
    bookHref: "/bundle",
    seeKit: "Что в комплекте",
    kitKicker: "В комплекте",
    kitTitle: `Комплект за ${price}`,
    booksLabel: "Книги",
    bookLink: "Подробнее о книге",
    booksBase: "/books",
    services: [
      { kicker: "SAPNUM", title: "Год размещения компании на SAPNUM", text: "Профиль вашей компании на международной платформе." },
      { kicker: "Академия", title: "Год в академии SAPNUM", text: "Практическое обучение бизнесу: продажи, финансы, команда и масштабирование на реальных международных кейсах." },
    ],
    bonusKicker: "Бонус для покупателей",
    mainKicker: "Главный приз",
    mainTitle: "на своё дело",
    mainText: "На запуск или развитие своего бизнеса. Деньги перечисляются на банковский счёт победителя, отчитываться о тратах не нужно.",
    prizesTitle: "30 поощрительных призов",
    pcs: "шт.",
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
    termsTitle: "Условия",
    terms: [
      "Участвуют дееспособные физические лица от 18 лет, находящиеся в Республике Казахстан.",
      "Отдельной платы за участие нет: комплект продаётся по обычной цене.",
      "Заказы, по которым оформлен возврат, из розыгрыша исключаются.",
      "Организатор — издательство ÖZGERIM, Астана. Налог с призов Организатор уплачивает как налоговый агент. Полные реквизиты — в правилах.",
    ],
    registry: "Реестр участников",
    rankingTitle: "Рейтинг приглашений",
    rankingUnit: "друзей с оплаченным комплектом",
    rankingNote: "Топ-10 пригласивших (от 3 покупок) получают AirPods 4.",
    winnersTitle: "Победители",
    closeTitle: `Три книги, SAPNUM и академия — ${price}`,
    rules: "Правила акции",
    rulesHref: "/promo/rules",
    meta: "Instagram и Meta не являются организаторами акции.",
  },
  kk: {
    kicker: "ÖZGERIM баспасы",
    titleMain: "Үш кітап, SAPNUM және академия",
    lead: `Сатып алушыларға бонус: өз ісіңізді ашуға немесе дамытуға ${mainPrize} және тағы 30 жүлде`,
    facts: ["3 кітап", "Компанияның SAPNUM-да бір жыл орналасуы", "SAPNUM академиясында бір жыл"],
    separate: `бөлек — ${separate}-ден бастап`,
    installment: "Kaspi арқылы 12 айға бөліп төлеуге болады",
    pay: [
      { title: "Kaspi арқылы төлеу", text: "Бізге WhatsApp-қа жазыңыз, тапсырысты рәсімдейміз." },
      { title: "12 айға бөліп төлеу", text: "Топтаманы Kaspi арқылы 12 айға бөліп төлеуге болады." },
    ],
    buy: "Топтаманы сатып алу",
    bookHref: "/kz/bundle",
    seeKit: "Топтамада не бар",
    kitKicker: "Топтамада",
    kitTitle: `Топтама — ${price}`,
    booksLabel: "Кітаптар",
    bookLink: "Кітап туралы толығырақ",
    booksBase: "/kz/books",
    services: [
      { kicker: "SAPNUM", title: "Компанияның SAPNUM-да бір жыл орналасуы", text: "Компанияңыздың халықаралық платформадағы профилі." },
      { kicker: "Академия", title: "SAPNUM академиясында бір жыл", text: "Бизнесті практикалық оқыту: сату, қаржы, команда және масштабтау нақты халықаралық кейстерде." },
    ],
    bonusKicker: "Сатып алушыларға бонус",
    mainKicker: "Бас жүлде",
    mainTitle: "өз ісіңізге",
    mainText: "Өз бизнесіңізді ашуға немесе дамытуға. Ақша жеңімпаздың банк шотына аударылады, жұмсалғаны туралы есеп талап етілмейді.",
    prizesTitle: "30 көтермелеу жүлдесі",
    pcs: "дана",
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
    termsTitle: "Шарттар",
    terms: [
      "Қазақстан Республикасында жүрген, 18 жасқа толған, әрекетке қабілетті жеке тұлғалар қатыса алады.",
      "Қатысу үшін бөлек ақы алынбайды: топтама әдеттегі бағамен сатылады.",
      "Қайтару ресімделген тапсырыстар ұтыс ойынынан шығарылады.",
      "Ұйымдастырушы — ÖZGERIM баспасы, Астана. Жүлделерден салықты Ұйымдастырушы салық агенті ретінде төлейді. Толық деректемелер — ережелерде.",
    ],
    registry: "Қатысушылар тізілімі",
    rankingTitle: "Шақырулар рейтингі",
    rankingUnit: "төленген топтамасы бар дос",
    rankingNote: "Ең көп шақырған 10 адам (кемінде 3 сатып алу) AirPods 4 алады.",
    winnersTitle: "Жеңімпаздар",
    closeTitle: `Үш кітап, SAPNUM және академия — ${price}`,
    rules: "Акция ережелері",
    rulesHref: "/kz/promo/rules",
    meta: "Instagram мен Meta акцияның ұйымдастырушылары емес.",
  },
};

// Три книги комплекта: обложки и описания берутся из каталога, ничего не дублируется.
function kitBooks(lang: Lang) {
  if (lang === "kk") {
    const god = getCatalogBookKz("god-and-businessman")!;
    const nomad = getCatalogBookKz("nomad-money-code")!;
    return [
      { slug: null, title: tetradKz.title, author: tetradKz.authors, text: tetradKz.subtitle, cover: tetradKz.cover, alt: `«${tetradKz.title}»` },
      { slug: god.slug, title: god.title, author: booksAuthorKz, text: god.tagline, cover: god.cover, alt: god.alt },
      { slug: nomad.slug, title: nomad.title, author: booksAuthorKz, text: nomad.tagline, cover: nomad.cover, alt: nomad.alt },
    ];
  }
  const god = getCatalogBook("god-and-businessman")!;
  const nomad = getCatalogBook("nomad-money-code")!;
  return [
    { slug: null, title: book.title, author: book.authors, text: book.subtitle, cover: "/images/tetrad-mockup-v2.jpg", alt: `Обложка книги «${book.title}»` },
    { slug: god.slug, title: god.title, author: booksAuthor, text: god.tagline, cover: god.cover, alt: god.alt },
    { slug: nomad.slug, title: nomad.title, author: booksAuthor, text: nomad.tagline, cover: nomad.cover, alt: nomad.alt },
  ];
}

export function PromoPage({ lang = "ru" }: { lang?: Lang }) {
  const t = content[lang];
  const books = kitBooks(lang);
  const site = company.site.replace("https://", "");

  return (
    <>
      <TrackBookView />
      {/* Без пунктов меню: из рекламы не уводим на другие страницы (просьба Магжана 29.12.2026). */}
      <Header lang={lang} action={{ href: t.bookHref, label: t.buy }} />
      <main id="main" lang={lang} className={`${serif.variable} promo pr`}>
        <section className="section--deep pr-hero">
          <div className="wrap pr-hero__grid">
            <div className="pr-hero__text" data-enter>
              <p className="small pr-kicker">{t.kicker}</p>
              <h1 className="pr-h1">{t.titleMain}</h1>
              <p className="body pr-lead">{t.lead}</p>
              <ul className="pr-facts">
                {t.facts.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <p className="pr-price">
                <span className="pr-price__now">{price}</span>
                <span className="pr-price__old">{t.separate}</span>
                <span className="pr-price__pay">{t.installment}</span>
              </p>
              <div className="pr-actions">
                <Link href={t.bookHref} className="pr-btn">{t.buy}</Link>
                <a href="#kit" className="pr-ghost">{t.seeKit}</a>
              </div>
            </div>
            <ul className="pr-books" data-enter>
              {books.map((b) => (
                <li key={b.title}>
                  <Image src={b.cover} alt={b.alt} width={928} height={1152} priority sizes="(max-width: 860px) 30vw, 22vw" />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="kit" className="section pr-kit">
          <div className="wrap">
            <p className="small pr-kicker pr-reveal">{t.kitKicker}</p>
            <h2 className="pr-h2 pr-reveal">{t.kitTitle}</h2>
            <p className="body pr-sub pr-reveal">{t.separate}</p>

            <ul className="pr-cards" aria-label={t.booksLabel}>
              {books.map((b, i) => (
                <li key={b.title} className="pr-card pr-reveal">
                  <span className="pr-card__photo">
                    <Image src={b.cover} alt={b.alt} width={928} height={1152} sizes="(max-width: 700px) 86vw, (max-width: 1100px) 33vw, 360px" />
                  </span>
                  <span className="pr-card__no">0{i + 1}</span>
                  <h3 className="pr-card__title">{b.title}</h3>
                  <p className="small pr-card__author">{b.author}</p>
                  <p className="small">{b.text}</p>
                  {b.slug ? (
                    <Link href={`${t.booksBase}/${b.slug}`} className="pr-card__link">
                      {t.bookLink} <span aria-hidden>→</span>
                      <span className="pr-card__url">{site}{t.booksBase}/{b.slug}</span>
                    </Link>
                  ) : null}
                </li>
              ))}
            </ul>

            <ul className="pr-services">
              {t.services.map((s) => (
                <li key={s.title} className="pr-service pr-reveal">
                  <p className="small">{s.kicker}</p>
                  <h3 className="pr-card__title">{s.title}</h3>
                  <p className="small">{s.text}</p>
                </li>
              ))}
            </ul>

            <div className="pr-buy pr-reveal">
              <p className="pr-price">
                <span className="pr-price__now">{price}</span>
                <span className="pr-price__old">{t.separate}</span>
                <span className="pr-price__pay">{t.installment}</span>
              </p>
              <Link href={t.bookHref} className="pr-btn">{t.buy}</Link>
            </div>

            <ul className="pr-pay">
              {t.pay.map((p) => (
                <li key={p.title} className="pr-reveal">
                  <h3 className="pr-card__title">{p.title}</h3>
                  <p className="small">{p.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section section--soft pr-prize">
          <div className="wrap">
            <article className="pr-main pr-reveal">
              <p className="small">{t.bonusKicker} · {t.mainKicker}</p>
              <p className="pr-main__sum">{mainPrize}</p>
              <h2 className="pr-main__title">{t.mainTitle}</h2>
              <p className="body">{t.mainText}</p>
            </article>

            <h2 className="pr-h2 pr-sub-h pr-reveal">{t.prizesTitle}</h2>
            <ul className="pr-prizes">
              {promo.prizes.map((p) => {
                const Icon = icons[p.icon as keyof typeof icons] ?? CreditCard;
                return (
                  <li key={p.ru} className="pr-reveal">
                    <Icon size={28} strokeWidth={1.25} aria-hidden />
                    <span className="pr-prizes__name">{p[lang]}</span>
                    <span className="small">{p.count} {t.pcs}</span>
                  </li>
                );
              })}
            </ul>

            <ul className="pr-dates">
              {t.dates.map(([date, label]) => (
                <li key={label} className="pr-reveal">
                  <b>{date}</b>
                  <span className="small">{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section pr-how">
          <div className="wrap">
            <h2 className="pr-h2 pr-reveal">{t.howTitle}</h2>
            <ol className="pr-steps">
              {t.steps.map((s, i) => (
                <li key={s.title} className="pr-reveal">
                  <span className="pr-steps__no" aria-hidden>{i + 1}</span>
                  <h3 className="pr-card__title">{s.title}</h3>
                  <p className="small">{s.text}</p>
                </li>
              ))}
            </ol>
            <div className="pr-actions pr-reveal">
              <Link href={t.bookHref} className="pr-btn pr-btn--dark">{t.buy}</Link>
            </div>
          </div>
        </section>

        <section className="section section--soft pr-trust">
          <div className="wrap pr-trust__grid">
            <div className="pr-reveal">
              <h2 className="pr-h2">{t.fairTitle}</h2>
              <ul className="pr-list">
                {t.fair.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              {registry.length ? <Link href="/promo/registry" className="pr-ghost pr-ghost--dark">{t.registry}</Link> : null}
            </div>
            <div className="pr-reveal">
              <h2 className="pr-h2">{t.termsTitle}</h2>
              <ul className="pr-list">
                {t.terms.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <Link href={t.rulesHref} className="pr-ghost pr-ghost--dark">{t.rules}</Link>
            </div>
          </div>
          {ranking.length || promo.winners.length ? (
            <div className="wrap pr-trust__more">
              {ranking.length ? (
                <div>
                  <h2 className="pr-h2">{t.rankingTitle}</h2>
                  <p className="small promo__gap">{t.rankingNote}</p>
                  <ol className="promo__top">
                    {ranking.map((r, i) => (
                      <li key={`${r.name}-${i}`}>
                        <span>{i + 1}. {r.name}</span>
                        <span className="small">{r.friends} {t.rankingUnit}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              ) : null}
              {promo.winners.length ? (
                <div>
                  <h2 className="pr-h2">{t.winnersTitle}</h2>
                  <ul className="promo__top">
                    {promo.winners.map((w) => (
                      <li key={`${w.prize}-${w.id}`}>
                        <span>{w.prize}</span>
                        <span className="small">{w.name} · ID {w.id}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          ) : null}
        </section>

        <section className="section--deep pr-close">
          <div className="wrap">
            <h2 className="pr-h2 pr-reveal">{t.closeTitle}</h2>
            <p className="body pr-lead pr-reveal">{t.lead}</p>
            <div className="pr-actions pr-reveal">
              <Link href={t.bookHref} className="pr-btn">{t.buy}</Link>
              <Link href={t.rulesHref} className="pr-ghost">{t.rules}</Link>
            </div>
            <p className="pr-meta">{t.meta}</p>
          </div>
        </section>
      </main>
      <Footer lang={lang} />
      <Link href={t.bookHref} className="sticky-cta">{t.buy} · {price}</Link>
    </>
  );
}
