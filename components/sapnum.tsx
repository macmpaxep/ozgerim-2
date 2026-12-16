import Image from "next/image";

type Lang = "ru" | "kk";

const content = {
  ru: {
    title: "Купите книгу и получите доступ к международной платформе SAPNUM",
    lead: "Здесь предприниматели находят инвесторов, партнёров и заказы. Что вы получите, зависит от того, начинаете вы своё дело или уже ведёте его.",
    startersKicker: "Если вы только начинаете",
    startersTitle: "Обучение бизнесу на SAPNUM по методике Айбара Абилова",
    startersPrice: "Обычно 450 000 ₸, с книгой бесплатно",
    startersNote: "Раздел запускается, доступ у вас будет с первого дня.",
    starters: [
      { title: "Помощь на старте", text: "Поддержка, пока вы открываете своё дело." },
      { title: "Выход на инвесторов", text: "Показываете свой проект тем, кто готов вложиться." },
      { title: "Реклама вашего дела", text: "Про ваш бизнес узнают пользователи SAPNUM." },
    ],
    ownersKicker: "Если у вас уже есть бизнес",
    ownersTitle: "Год на SAPNUM в подарок",
    ownersPrice: "Обычно размещение стоит 144 000 ₸",
    owners: [
      { title: "Ваш бизнес на платформе 12 месяцев", text: "Профиль компании видят предприниматели и клиенты SAPNUM." },
      { title: "Аналитика бизнеса", text: "Цифры по вашему делу в одном месте." },
      { title: "Рекламные возможности", text: "Продвижение среди пользователей платформы." },
      { title: "Общение с предпринимателями", text: "Новые знакомства и обмен опытом." },
    ],
    shots: {
      feed: ["Лента SAPNUM: посты компаний, темы, ИИ-ассистент и чат", "Лента: компании публикуют товары, услуги и кейсы"],
      catalog: ["Каталог товаров и услуг компаний на SAPNUM", "Каталог товаров и услуг участников"],
      companies: ["Список компаний, зарегистрированных на SAPNUM", "Компании, которые уже зарегистрированы"],
    },
    insideAlt: "Раздел «Что внутри» на sapnum.com: профиль компании, дашборд метрик, аналитик и обсуждения",
    insideCaption: "Что внутри платформы. Подробнее на",
  },
  kk: {
    title: "Кітапты сатып алып, SAPNUM халықаралық платформасына қол жеткізіңіз",
    lead: "Мұнда кәсіпкерлер инвестор, серіктес және тапсырыс табады. Сізге не берілетіні ісіңізді енді бастап жатқаныңызға немесе жүргізіп отырғаныңызға байланысты.",
    startersKicker: "Егер енді бастап жатсаңыз",
    startersTitle: "SAPNUM-да Айбар Әбіловтің әдістемесі бойынша бизнесті оқыту",
    startersPrice: "Әдетте 450 000 ₸, кітаппен бірге тегін",
    startersNote: "Бөлім іске қосылып жатыр, сізге алғашқы күннен ашық болады.",
    starters: [
      { title: "Бастапқы көмек", text: "Өз ісіңізді ашып жатқанда қолдау көрсетіледі." },
      { title: "Инвесторларға шығу", text: "Жобаңызды қаражат салуға дайын адамдарға көрсетесіз." },
      { title: "Ісіңіздің жарнамасы", text: "Бизнесіңізді SAPNUM қолданушылары біледі." },
    ],
    ownersKicker: "Егер бизнесіңіз бар болса",
    ownersTitle: "SAPNUM-да бір жыл сыйлыққа",
    ownersPrice: "Әдетте орналастыру 144 000 ₸ тұрады",
    owners: [
      { title: "Бизнесіңіз платформада 12 ай", text: "Компания профилін SAPNUM кәсіпкерлері мен клиенттері көреді." },
      { title: "Бизнес аналитикасы", text: "Ісіңіз бойынша сандар бір жерде." },
      { title: "Жарнама мүмкіндіктері", text: "Платформа қолданушылары арасында ілгерілету." },
      { title: "Кәсіпкерлермен байланыс", text: "Жаңа таныстықтар мен тәжірибе алмасу." },
    ],
    shots: {
      feed: ["SAPNUM лентасы: компаниялардың жазбалары, тақырыптар, ЖИ-көмекші және чат", "Лента: компаниялар тауарлары, қызметтері мен кейстерін жариялайды"],
      catalog: ["SAPNUM-дағы компаниялардың тауарлары мен қызметтерінің каталогы", "Қатысушылардың тауарлары мен қызметтерінің каталогы"],
      companies: ["SAPNUM-да тіркелген компаниялар тізімі", "Тіркеліп үлгерген компаниялар"],
    },
    insideAlt: "sapnum.com сайтындағы платформаның ішкі бөлімдері: компания профилі, көрсеткіштер тақтасы, талдаушы және талқылаулар",
    insideCaption: "Платформаның ішінде не бар. Толығырақ:",
  },
};

function List({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ul className="sapnum__list">
      {items.map((i) => (
        <li key={i.title}>
          <b>{i.title}</b>
          <span className="small">{i.text}</span>
        </li>
      ))}
    </ul>
  );
}

// Бонус к «Тетради в клетку»: доступ к платформе SAPNUM.
export function Sapnum({ lang = "ru" }: { lang?: Lang }) {
  const t = content[lang];
  return (
    <section id="sapnum" className="section">
      <div className="wrap">
        <h2 className="h2">{t.title}</h2>
        <p className="body sapnum__lead">{t.lead}</p>

        <div className="sapnum__cards">
          <article className="sapnum__card">
            <p className="small">{t.startersKicker}</p>
            <h3 className="h3">{t.startersTitle}</h3>
            <p className="sapnum__price">{t.startersPrice}</p>
            <p className="small">{t.startersNote}</p>
            <List items={t.starters} />
          </article>
          <article className="sapnum__card">
            <p className="small">{t.ownersKicker}</p>
            <h3 className="h3">{t.ownersTitle}</h3>
            <p className="sapnum__price">{t.ownersPrice}</p>
            <List items={t.owners} />
          </article>
        </div>

        <div className="sapnum__shots">
          {(["feed", "catalog", "companies"] as const).map((k) => (
            <figure key={k}>
              <Image src={`/images/sapnum/${k}.jpg`} width={1600} height={1075} alt={t.shots[k][0]} sizes="(max-width: 860px) 100vw, 640px" />
              <figcaption className="small">{t.shots[k][1]}</figcaption>
            </figure>
          ))}
          <figure>
            <Image src="/images/sapnum/inside.jpg" width={1600} height={660} alt={t.insideAlt} sizes="(max-width: 860px) 100vw, 640px" />
            <figcaption className="small">
              {t.insideCaption}{" "}
              <a href="https://sapnum.com/feed" target="_blank" rel="noopener noreferrer">sapnum.com/feed</a>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

const included = [
  { title: "Книга «Тетрадь в клетку»", text: "Роман-дневник бизнесмена с доставкой по Казахстану" },
  { title: "Начинающим: обучение по методике Айбара Абилова", text: "Обычно 450 000 ₸" },
  { title: "Действующим: год размещения на SAPNUM", text: "Обычно 144 000 ₸" },
  { title: "Письмо автора и QR-код", text: "Бонусы, которых нет в открытом доступе" },
  { title: "Личный ответ автора", text: "На ваш вопрос о бизнесе, для покупателей до 31 декабря" },
];

export function Included() {
  return (
    <div className="included">
      <p className="small">Всё это за одну книгу</p>
      <List items={included} />
      <p className="small">10% с продаж идёт нуждающимся и приютам для животных.</p>
    </div>
  );
}
