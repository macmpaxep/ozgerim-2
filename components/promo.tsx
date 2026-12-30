import Image from "next/image";
import Link from "next/link";
import { Source_Serif_4 } from "next/font/google";
import { judges, noJudges } from "@/config/contest";
import { book } from "@/lib/data";
import { getCatalogBook, booksAuthor } from "@/lib/books";
import { booksAuthorKz, getCatalogBookKz, tetradKz } from "@/lib/books-kz";
import { BUNDLE_PRICE, formatTenge } from "@/lib/offer";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { LeadForm, type LeadPlace } from "@/components/lead-form";
import { TrackBookView, TrackedLink } from "@/components/tracked";
import { leadsReady } from "@/lib/leads";

type Lang = "ru" | "kk";

// Редакционная антиква для заголовков и крупных цифр. Подключается только на странице комплекта /promo.
const serif = Source_Serif_4({
  variable: "--font-serif",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["400", "500"],
  display: "swap",
});

const price = formatTenge(BUNDLE_PRICE);

// Кнопки «Купить» ведут сразу в WhatsApp, нажатие отправляет в Meta InitiateCheckout и Contact.
const orderUrlKk = `https://wa.me/77753928056?text=${encodeURIComponent("Сайттан жазып отырмын: 15 000 ₸-ге SAPNUM-да бір жылдық орналастыру мен академияны сатып алғым келеді. Үш кітап сыйға")}`;

const orderUrlRu = `https://wa.me/77753928056?text=${encodeURIComponent("Пишу из сайта, хочу купить размещение на SAPNUM и академию на год за 15 000 ₸. Три книги в подарок")}`;

const content = {
  ru: {
    kicker: "SAPNUM, площадка для бизнеса",
    slogan: "Вырастим 10\u00a0000 международных предпринимателей из\u00a0Казахстана!",
    titleMain: "Ваша компания в\u00a0каталоге SAPNUM на\u00a0целый год",
    lead: "На SAPNUM компании показывают свои товары и услуги, а заказчик ищет нужное и звонит им напрямую. Вместе с размещением вы получаете год в академии SAPNUM и три книги в подарок.",
    priceNote: "Можно в рассрочку Kaspi на\u00a012\u00a0месяцев",
    closeLead: "Три книги в подарок доставим по Казахстану. Покупатели могут подать проект на грант для бизнеса до 15 млн ₸.",
    installment: "Можно в рассрочку Kaspi на 12 месяцев либо оплата 100% через Freedom Bank",
    pay: [
      { title: "Оплата через Kaspi", text: "Напишите нам в WhatsApp, и мы оформим заказ." },
      { title: "Рассрочка на 12 месяцев", text: "Размещение и академию можно оплатить в рассрочку Kaspi на 12 месяцев." },
      { title: "Оплата 100% через Freedom\u00a0Bank", text: "Напишите нам в WhatsApp или оставьте заявку, и мы выставим счёт." },
    ],
    buy: "Купить размещение",
    buyShort: "Купить",
    orderUrl: orderUrlRu,
    kitKicker: "Что вы покупаете",
    kitTitle: `Год на SAPNUM и\u00a0в\u00a0академии за ${price}`,
    giftTitle: "Три книги в подарок",
    giftText: "Дарим каждому, кто купил размещение. Доставим по Казахстану.",
    booksLabel: "Книги",
    bookLink: "Подробнее о книге",
    bookInside: "Что в книге",
    services: [
      { kicker: "SAPNUM", title: "Год размещения компании на SAPNUM", text: "Страница компании, товары и услуги в общем каталоге." },
      { kicker: "Академия", title: "Год в академии SAPNUM", text: "Академия от основателя международного холдинга: Казахстан, Франция, Африка. Короткие уроки на цифрах: идея, расчёт, типичная ошибка и задание. Сейчас открыты три урока, остальные скоро." },
    ],
    aboutTitle: "Что такое SAPNUM",
    about: "Сайт, где у каждой компании есть своя страница, а товары и услуги всех компаний собраны в одном каталоге. Каталог открыт для всех, входить не нужно.",
    how: [
      { title: "Вы создаёте страницу компании", text: "Чем занимаетесь, где работаете, телефон и WhatsApp." },
      { title: "Добавляете товары и услуги", text: "С фото и ценой. Они попадают в общий каталог." },
      { title: "Заказчик видит вас в поиске", text: "Открывает карточку и звонит или пишет вам сам." },
    ],
    shots: [
      { src: "/images/sapnum/promo-search.jpg", w: 826, h: 668, alt: "Каталог SAPNUM: по слову «кабель» показаны товары нескольких компаний", text: "Каталог. Человек ищет «кабель» и видит товары разных компаний.", link: "Открыть каталог SAPNUM", href: "https://sapnum.com/catalog" },
      { src: "/images/sapnum/promo-lesson.jpg", w: 780, h: 1328, alt: "Урок академии SAPNUM «Юнит-экономика на одном клиенте»", text: "Академия. Урок на 8 минут с формулами и заданием.", link: "Открыть урок", href: "https://sapnum.com/academy/unit-ekonomika" },
    ],
    shotsNote: "Снимки сделаны на sapnum.com 30 декабря 2026. Обе страницы открываются без входа.",
    grantTeaser: "Купившие размещение могут подать проект на грант для бизнеса до 15 млн ₸",
    grantMore: "Как получить грант",
    gainTitle: "Что вам даёт год на SAPNUM",
    gain: [
      { title: "Реклама бизнеса", text: "Профиль компании, товары и услуги в каталоге на 12 месяцев." },
      { title: "Заказчики", text: "Показывайте, что вы делаете, и ищите тех, кому это нужно." },
      { title: "Партнёры", text: "Рассказывайте о проектах в ленте и ищите тех, кто готов в них участвовать." },
      { title: "Академия", text: "Короткие уроки на цифрах. Три открыты, остальные скоро." },
    ],
    gainNote: "Размещение, академию и книги вы получаете в любом случае, участвуете в конкурсе или нет. Число заказов не гарантируем.",
    grantKicker: "Конкурс «Проекты SAPNUM»",
    grantSum: "до 15 млн ₸",
    grantTitle: "До 103 проектов получат гранты на бизнес",
    grantText: "Конкурс для тех, кто купил размещение на SAPNUM. Венчурные эксперты выбирают победителей по баллам. Гранты даёт холдинг, который создал бизнес-платформу SAPNUM, академию SAPNUM, IT-проекты и медиаиздания.",
    grants: [["15 млн ₸", "за первое место"], ["7,5 млн ₸", "за второе место"], ["3 млн ₸", "за третье место"], ["по 100 тыс. ₸", "ещё ста проектам"]],
    howTitle: "Как всё пройдёт",
    steps: [
      { title: "Вы покупаете размещение и академию", text: "Можно через Kaspi, в рассрочку на 12 месяцев или 100% через Freedom Bank." },
      { title: "Получаете доступ и книги в подарок", text: "Доступ на год, книги доставим по Казахстану." },
      { title: "Публикуете проект на SAPNUM", text: "До 25 мая 2027. Кто ваш клиент, сколько вы зарабатываете и на что пойдёт грант." },
      { title: "Венчурные эксперты ставят баллы", text: "Лучшие проекты выходят в финал." },
      { title: "Финалисты защищают проекты", text: "Онлайн, перед экспертами." },
      { title: "Объявляем победителей", text: "5 июня 2027. Публикуем баллы и объясняем выбор." },
    ],
    scoreTitle: "Как эксперты ставят баллы",
    score: [["Польза и спрос", 25], ["Расчёты", 25], ["План", 20], ["На что пойдёт грант", 15], ["Готовность автора", 15]] as [string, number][],
    scoreNote: "Всего 100 баллов, для гранта нужно не меньше 50. Если баллы равны, выше проект с лучшими расчётами. Жребий не используем.",
    judgesTitle: "Венчурные эксперты",
    termsTitle: "Условия",
    terms: [
      "Участвуют покупатели годового размещения на SAPNUM от 18 лет, которые находятся в Казахстане.",
      "Зарегистрированный бизнес не обязателен, но идея должна быть проверена на практике: первые продажи, заявки или отзывы людей.",
      "Один участник подаёт один проект. Вторая покупка баллов не добавляет.",
      "Гранты получат авторы 103 лучших проектов по баллам экспертов, не каждый участник.",
      "Отдельной платы за заявку нет.",
      "Instagram и Meta не организуют конкурс.",
    ],
    rules: "Правила конкурса",
    rulesHref: "/promo/rules",
    closeTitle: `Год на SAPNUM и в\u00a0академии за ${price}`,
  },
  kk: {
    kicker: "SAPNUM, бизнеске арналған алаң",
    slogan: "Қазақстаннан 10\u00a0000 халықаралық кәсіпкер өсіреміз!",
    titleMain: "Компанияңыз SAPNUM каталогында бір\u00a0жыл тұрады",
    lead: "SAPNUM-да компаниялар тауарлары мен қызметтерін көрсетеді, ал тапсырыс беруші керегін іздеп, тікелей хабарласады. Орналастырумен бірге SAPNUM академиясына бір жылдық қолжетімділік және сыйға үш кітап аласыз.",
    priceNote: "Kaspi арқылы 12\u00a0айға бөліп төлеуге болады",
    closeLead: "Сыйға берілетін үш кітапты Қазақстан бойынша жеткіземіз. Сатып алушылар 15 млн ₸-ге дейінгі бизнес-грантқа жоба ұсына алады.",
    installment: "Kaspi арқылы 12 айға бөліп төлеуге немесе Freedom Bank арқылы 100% төлеуге болады",
    pay: [
      { title: "Kaspi арқылы төлеу", text: "Бізге WhatsApp-қа жазыңыз, тапсырысты рәсімдейміз." },
      { title: "12 айға бөліп төлеу", text: "Орналастыру мен академияны Kaspi арқылы 12 айға бөліп төлеуге болады." },
      { title: "Freedom Bank арқылы 100% төлеу", text: "WhatsApp-қа жазыңыз немесе өтінім қалдырыңыз, төлем шотын жібереміз." },
    ],
    buy: "Орналастыруды сатып алу",
    buyShort: "Сатып алу",
    orderUrl: orderUrlKk,
    kitKicker: "Не сатып аласыз",
    kitTitle: `SAPNUM мен академияда бір\u00a0жыл: ${price}`,
    giftTitle: "Сыйға үш кітап",
    giftText: "Орналастыруды сатып алған әр адамға сыйлаймыз. Қазақстан бойынша жеткіземіз.",
    booksLabel: "Кітаптар",
    bookLink: "Кітап туралы толығырақ",
    bookInside: "Кітапта не бар",
    services: [
      { kicker: "SAPNUM", title: "Компанияның SAPNUM-да бір жыл орналасуы", text: "Компания парақшасы, ортақ каталогтағы тауарлар мен қызметтер." },
      { kicker: "Академия", title: "SAPNUM академиясында бір жыл", text: "Халықаралық холдинг негізін қалаушының академиясы: Қазақстан, Франция, Африка. Сандарға негізделген қысқа сабақтар: идея, есеп, жиі кездесетін қате және тапсырма. Қазір үш сабақ ашық, қалғаны жақында." },
    ],
    aboutTitle: "SAPNUM деген не",
    about: "Әр компанияның өз парақшасы бар сайт. Барлық компанияның тауарлары мен қызметтері бір каталогқа жиналған. Каталог бәріне ашық, кіру қажет емес.",
    how: [
      { title: "Компания парақшасын жасайсыз", text: "Немен айналысасыз, қайда жұмыс істейсіз, телефон және WhatsApp." },
      { title: "Тауарлар мен қызметтерді қосасыз", text: "Фотосы және бағасымен. Олар ортақ каталогқа түседі." },
      { title: "Тапсырыс беруші сізді іздеуден көреді", text: "Карточканы ашып, өзі қоңырау шалады немесе жазады." },
    ],
    shots: [
      { src: "/images/sapnum/promo-search.jpg", w: 826, h: 668, alt: "SAPNUM каталогы: «кабель» сөзі бойынша бірнеше компанияның тауарлары", text: "Каталог. Адам «кабель» деп іздеп, әр компанияның тауарын көреді.", link: "SAPNUM каталогын ашу", href: "https://sapnum.com/catalog" },
      { src: "/images/sapnum/promo-lesson.jpg", w: 780, h: 1328, alt: "SAPNUM академиясының сабағы", text: "Академия. Формулалары мен тапсырмасы бар 8 минуттық сабақ (орыс тілінде).", link: "Сабақты ашу", href: "https://sapnum.com/academy/unit-ekonomika" },
    ],
    shotsNote: "Суреттер sapnum.com сайтынан 2026 жылғы 30 желтоқсанда алынды. Екі бет те кірусіз ашылады.",
    grantTeaser: "Орналастыруды сатып алғандар 15 млн ₸-ге дейінгі бизнес-грантқа жоба ұсына алады",
    grantMore: "Грантты қалай алуға болады",
    gainTitle: "SAPNUM‑дағы бір жыл сізге не береді",
    gain: [
      { title: "Бизнес жарнамасы", text: "Компания профилі, тауарлар мен қызметтер каталогта 12 ай тұрады." },
      { title: "Тапсырыс берушілер", text: "Не істейтініңізді көрсетіп, соған мұқтаж адамдарды іздеңіз." },
      { title: "Серіктестер", text: "Жобаларыңызды лентада айтып, оларға қатысуға дайын адамдарды іздеңіз." },
      { title: "Академия", text: "Сандарға негізделген қысқа сабақтар. Үшеуі ашық, қалғаны жақында." },
    ],
    gainNote: "Байқауға қатыссаңыз да, қатыспасаңыз да, орналастыруды, академияны және кітаптарды аласыз. Тапсырыс санына кепілдік бермейміз.",
    grantKicker: "«SAPNUM жобалары» байқауы",
    grantSum: "15 млн ₸‑ге дейін",
    grantTitle: "103 жобаға дейін бизнеске грант алады",
    grantText: "Байқау SAPNUM-да орналастыруды сатып алғандарға арналған. Жеңімпаздарды венчурлік сарапшылар ұпай бойынша таңдайды. Грантты SAPNUM бизнес-платформасын, SAPNUM академиясын, IT-жобалар мен медиабасылымдарды құрған холдинг береді.",
    grants: [["15 млн ₸", "бірінші орынға"], ["7,5 млн ₸", "екінші орынға"], ["3 млн ₸", "үшінші орынға"], ["100 мың ₸-ден", "тағы жүз жобаға"]],
    howTitle: "Байқау қалай өтеді",
    steps: [
      { title: "Орналастыру мен академияны сатып аласыз", text: "Kaspi арқылы, 12 айға бөліп немесе Freedom Bank арқылы 100% төлеуге болады." },
      { title: "Қолжетімділік пен сыйға кітаптар аласыз", text: "Қолжетімділік бір жылға, кітаптарды Қазақстан бойынша жеткіземіз." },
      { title: "Жобаңызды SAPNUM-да жариялайсыз", text: "2027 жылғы 25 мамырға дейін. Клиентіңіз кім, қанша табасыз және грант неге жұмсалады." },
      { title: "Венчурлік сарапшылар ұпай қояды", text: "Үздік жобалар финалға шығады." },
      { title: "Финалистер жобаларын қорғайды", text: "Онлайн, сарапшылар алдында." },
      { title: "Жеңімпаздарды жариялаймыз", text: "2027 жылғы 5 маусым. Ұпайларды жариялап, таңдауды түсіндіреміз." },
    ],
    scoreTitle: "Сарапшылар ұпайды қалай қояды",
    score: [["Пайда және сұраныс", 25], ["Есептер", 25], ["Жоспар", 20], ["Грант неге жұмсалады", 15], ["Автордың дайындығы", 15]] as [string, number][],
    scoreNote: "Барлығы 100 ұпай, грант алу үшін кемінде 50 керек. Ұпай тең болса, есебі жақсы жоба жоғары тұрады. Жеребе тартпаймыз.",
    judgesTitle: "Венчурлік сарапшылар",
    termsTitle: "Шарттар",
    terms: [
      "Қазақстанда жүрген, 18 жасқа толған, SAPNUM-да бір жылдық орналастыруды сатып алғандар қатысады.",
      "Тіркелген бизнес міндетті емес, бірақ идея іс жүзінде тексерілген болуы керек: алғашқы сатылымдар, өтінімдер немесе адамдардың пікірлері.",
      "Бір қатысушы бір жоба ұсынады. Екінші сатып алу ұпай қоспайды.",
      "Грантты әр қатысушы емес, сарапшылардың ұпайы бойынша үздік 103 жобаның авторы алады.",
      "Өтінім үшін бөлек ақы алынбайды.",
      "Instagram мен Meta байқауды ұйымдастырмайды.",
    ],
    rules: "Байқау ережелері",
    rulesHref: "/kz/promo/rules",
    closeTitle: `SAPNUM мен академияда бір\u00a0жыл: ${price}`,
  },
};

// «Что в книге» у «Тетради в клетку»: текст Магжана от 29.12.2026, только для /promo.
const tetradInside = {
  ru: "Интересные истории из предпринимательского пути Каныша Рахмановича и Айбара, его племянника. Взгляд на бизнес глазами старого и нового поколения. Инсайты. Вдохновения. Мотивация. Уроки.",
  kk: "Қаныш Рахманұлы мен оның жиені Айбардың кәсіпкерлік жолынан қызықты оқиғалар. Бизнеске аға буын мен жаңа буынның көзімен қарау. Инсайттар. Шабыт. Мотивация. Сабақтар.",
};

const tetradLead = {
  ru: "Роман-дневник двух предпринимателей, дяди и племянника: от мешка сахара в 1992-м до бизнеса наших дней.",
  kk: "Екі кәсіпкердің, ағасы мен жиенінің роман-күнделігі: 1992 жылғы бір қап қанттан бүгінгі бизнеске дейін.",
};

// Три книги комплекта: обложки и описания берутся из каталога, ничего не дублируется.
// Отрывки (excerpt) сюда не выводим: они сочинены без рукописей.
function kitBooks(lang: Lang) {
  if (lang === "kk") {
    const god = getCatalogBookKz("god-and-businessman")!;
    const nomad = getCatalogBookKz("nomad-money-code")!;
    return [
      { title: tetradKz.title, author: tetradKz.authors, text: [tetradLead.kk, tetradKz.note], inside: tetradInside.kk, cover: tetradKz.cover, alt: `«${tetradKz.title}»` },
      { title: god.title, author: booksAuthorKz, text: [god.tagline], inside: "", cover: god.cover, alt: god.alt },
      { title: nomad.title, author: booksAuthorKz, text: [nomad.tagline], inside: "", cover: nomad.cover, alt: nomad.alt },
    ];
  }
  const god = getCatalogBook("god-and-businessman")!;
  const nomad = getCatalogBook("nomad-money-code")!;
  return [
    { title: book.title, author: book.authors, text: [tetradLead.ru, book.note], inside: tetradInside.ru, cover: "/images/tetrad-mockup-v2.jpg", alt: `Обложка книги «${book.title}»` },
    { title: god.title, author: booksAuthor, text: [god.tagline], inside: "", cover: god.cover, alt: god.alt },
    { title: nomad.title, author: booksAuthor, text: [nomad.tagline], inside: "", cover: nomad.cover, alt: nomad.alt },
  ];
}

export function PromoPage({ lang = "ru" }: { lang?: Lang }) {
  const t = content[lang];
  const books = kitBooks(lang);
  // форма появляется, только когда на хостинге задан бот: иначе заявка никуда не дойдёт
  const form = (place: LeadPlace) => (leadsReady() ? <LeadForm lang={lang} place={place} /> : null);

  return (
    <>
      <TrackBookView />
      {/* Без пунктов меню: из рекламы не уводим на другие страницы (просьба Магжана 29.12.2026). */}
      <Header lang={lang} action={{ href: t.orderUrl, label: t.buyShort }} />
      <main id="main" lang={lang} className={`${serif.variable} promo pr`}>
        <section className="section--deep pr-hero">
          <div className="wrap pr-hero__grid">
            <div className="pr-hero__text" data-enter>
              <p className="small pr-kicker">{t.kicker}</p>
              <h1 className="pr-h1">{t.titleMain}</h1>
              <p className="body pr-lead">{t.lead}</p>
              <p className="pr-slogan">{t.slogan}</p>
              <p className="pr-price">
                <span className="pr-price__now">{price}</span>
                <span className="pr-price__pay">{t.priceNote}</span>
              </p>
              <div className="pr-actions">
                <TrackedLink event="InitiateCheckout" href={t.orderUrl} target="_blank" rel="noopener noreferrer" className="pr-btn">{t.buy}</TrackedLink>
                <a href="#sapnum" className="pr-ghost">{t.aboutTitle}</a>
              </div>
            </div>
            <div className="pr-gifts">
            <p className="pr-gift-cap">{t.giftTitle}</p>
            <ul className="pr-books" data-enter>
              {books.map((b) => (
                <li key={b.title}>
                  <Image src={b.cover} alt={b.alt} width={928} height={1152} priority sizes="(max-width: 860px) 30vw, 22vw" />
                </li>
              ))}
            </ul>
            </div>
          </div>
        </section>

        <section id="sapnum" className="section pr-what">
          <div className="wrap">
            <h2 className="pr-h2 pr-reveal">{t.aboutTitle}</h2>
            <p className="body pr-what__lead pr-reveal">{t.about}</p>
            {/* Настоящие снимки sapnum.com, без выдуманных компаний и цифр. */}
            <div className="pr-shots">
              {t.shots.map((x) => (
                <figure key={x.src} className="pr-shot pr-reveal">
                  <Image src={x.src} alt={x.alt} width={x.w} height={x.h} sizes="(max-width: 860px) 92vw, 720px" />
                  <figcaption>
                    <span className="small">{x.text}</span>
                    <a href={x.href} target="_blank" rel="noopener noreferrer">{x.link}</a>
                  </figcaption>
                </figure>
              ))}
            </div>
            <p className="small gr-note">{t.shotsNote}</p>
            <ol className="pr-how">
              {t.how.map((h, i) => (
                <li key={h.title} className="gr-card pr-reveal">
                  <span className="pr-steps__no" aria-hidden>{i + 1}</span>
                  <h3 className="pr-card__title">{h.title}</h3>
                  <p className="small">{h.text}</p>
                </li>
              ))}
            </ol>
            <p className="pr-teaser pr-reveal">
              <span>{t.grantTeaser}</span>
              <a href="#grant">{t.grantMore}</a>
            </p>
          </div>
        </section>

        <section id="kit" className="section pr-kit">
          <div className="wrap">
            <p className="small pr-kicker pr-reveal">{t.kitKicker}</p>
            <h2 className="pr-h2 pr-reveal">{t.kitTitle}</h2>

            <ul className="pr-services">
              {t.services.map((s) => (
                <li key={s.title} className="pr-service pr-reveal">
                  <p className="small">{s.kicker}</p>
                  <h3 className="pr-card__title">{s.title}</h3>
                  <p className="small">{s.text}</p>
                </li>
              ))}
            </ul>

            <h3 className="pr-h2 pr-gift pr-reveal">{t.giftTitle}</h3>
            <p className="body pr-what__lead pr-reveal">{t.giftText}</p>
            <ul className="pr-cards" aria-label={t.booksLabel}>
              {books.map((b, i) => (
                <li key={b.title} className="pr-card pr-reveal">
                  <span className="pr-card__photo">
                    <Image src={b.cover} alt={b.alt} width={928} height={1152} sizes="(max-width: 700px) 86vw, (max-width: 1100px) 33vw, 360px" />
                  </span>
                  <span className="pr-card__no">0{i + 1}</span>
                  <h3 className="pr-card__title">{b.title}</h3>
                  <p className="small pr-card__author">{b.author}</p>
                  <details className="pr-more">
                    <summary>{t.bookLink}</summary>
                    <div className="pr-more__text">
                      {b.text.map((p) => (
                        <p key={p} className="small">{p}</p>
                      ))}
                      {b.inside ? (
                        <>
                          <p className="small pr-more__label">{t.bookInside}</p>
                          <p className="small">{b.inside}</p>
                        </>
                      ) : null}
                    </div>
                  </details>
                </li>
              ))}
            </ul>

            {form("top")}

            <h2 className="pr-h2 pr-sub-h pr-reveal">{t.gainTitle}</h2>
            <ul className="gr-grid">
              {t.gain.map((g) => (
                <li key={g.title} className="gr-card pr-reveal">
                  <h3 className="pr-card__title">{g.title}</h3>
                  <p className="small">{g.text}</p>
                </li>
              ))}
            </ul>
            <p className="small gr-note">{t.gainNote}</p>

            <div id="buy" className="pr-buy pr-reveal">
              <p className="pr-price">
                <span className="pr-price__now">{price}</span>
                <span className="pr-price__pay">{t.installment}</span>
              </p>
              <TrackedLink event="InitiateCheckout" href={t.orderUrl} target="_blank" rel="noopener noreferrer" className="pr-btn">{t.buy}</TrackedLink>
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

        <section id="grant" className="section gr">
          <div className="wrap">
            <article className="gr-card gr-main pr-reveal">
              <p className="small">{t.grantKicker}</p>
              <p className="pr-main__sum">{t.grantSum}</p>
              <h2 className="pr-main__title">{t.grantTitle}</h2>
              <p className="body">{t.grantText}</p>
            </article>
            <ul className="gr-grid gr-grid--4">
              {t.grants.map(([sum, place]) => (
                <li key={sum} className="gr-card pr-reveal">
                  <b className="gr-sum">{sum}</b>
                  <span className="small">{place}</span>
                </li>
              ))}
            </ul>

            <h2 className="pr-h2 pr-sub-h pr-reveal">{t.howTitle}</h2>
            <ol className="pr-steps">
              {t.steps.map((s, i) => (
                <li key={s.title} className="pr-reveal">
                  <span className="pr-steps__no" aria-hidden>{i + 1}</span>
                  <h3 className="pr-card__title">{s.title}</h3>
                  <p className="small">{s.text}</p>
                </li>
              ))}
            </ol>

            {form("grant")}

            <div className="gr-two">
              <div className="gr-card pr-reveal">
                <h2 className="pr-main__title">{t.scoreTitle}</h2>
                <dl className="gr-score">
                  {t.score.map(([name, max]) => (
                    <div key={name}>
                      <dt>{name}</dt>
                      <dd>{max}</dd>
                    </div>
                  ))}
                </dl>
                <p className="small">{t.scoreNote}</p>
              </div>
              <div className="gr-card pr-reveal">
                <h2 className="pr-main__title">{t.termsTitle}</h2>
                <ul className="pr-list">
                  {t.terms.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <Link href={t.rulesHref} className="pr-ghost pr-ghost--dark">{t.rules}</Link>
              </div>
            </div>
            <div className="gr-card gr-judges pr-reveal">
              <h2 className="pr-main__title">{t.judgesTitle}</h2>
              {judges.length ? (
                <ul className="gr-people">
                  {judges.map((j) => (
                    <li key={j.name.ru}>
                      <b>{j.name[lang]}</b>
                      <span className="small">{j.about[lang]}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="body">{noJudges[lang]}</p>
              )}
            </div>
          </div>
        </section>

        <section className="section--deep pr-close">
          <div className="wrap">
            <h2 className="pr-h2 pr-reveal">{t.closeTitle}</h2>
            <p className="body pr-lead pr-reveal">{t.closeLead}</p>
            <div className="pr-actions pr-reveal">
              <TrackedLink event="InitiateCheckout" href={t.orderUrl} target="_blank" rel="noopener noreferrer" className="pr-btn">{t.buy}</TrackedLink>
            </div>
            {form("bottom")}
          </div>
        </section>
      </main>
      <Footer lang={lang} hideDirections />
      <TrackedLink event="InitiateCheckout" href={t.orderUrl} target="_blank" rel="noopener noreferrer" className="sticky-cta">{t.buy} · {price}</TrackedLink>
    </>
  );
}
