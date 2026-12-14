import Image from "next/image";

const starters = [
  { title: "Помощь на старте", text: "Поддержка, пока вы открываете своё дело." },
  { title: "Выход на инвесторов", text: "Показываете свой проект тем, кто готов вложиться." },
  { title: "Реклама вашего дела", text: "Про ваш бизнес узнают пользователи SAPNUM." },
];

const owners = [
  { title: "Ваш бизнес на платформе 12 месяцев", text: "Профиль компании видят предприниматели и клиенты SAPNUM." },
  { title: "Аналитика бизнеса", text: "Цифры по вашему делу в одном месте." },
  { title: "Рекламные возможности", text: "Продвижение среди пользователей платформы." },
  { title: "Общение с предпринимателями", text: "Новые знакомства и обмен опытом." },
];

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
export function Sapnum() {
  return (
    <section id="sapnum" className="section">
      <div className="wrap">
        <h2 className="h2">Купите книгу и получите доступ к международной платформе SAPNUM</h2>
        <p className="body sapnum__lead">
          Здесь предприниматели находят инвесторов, партнёров и заказы. Что вы получите, зависит от того,
          начинаете вы своё дело или уже ведёте его.
        </p>

        <div className="sapnum__cards">
          <article className="sapnum__card">
            <p className="small">Если вы только начинаете</p>
            <h3 className="h3">Обучение бизнесу на SAPNUM по методике Айбара Абилова</h3>
            <p className="sapnum__price">Обычно 450 000 ₸, с книгой бесплатно</p>
            <p className="small">Раздел запускается, доступ у вас будет с первого дня.</p>
            <List items={starters} />
          </article>
          <article className="sapnum__card">
            <p className="small">Если у вас уже есть бизнес</p>
            <h3 className="h3">Год на SAPNUM в подарок</h3>
            <p className="sapnum__price">Обычно размещение стоит 144 000 ₸</p>
            <List items={owners} />
          </article>
        </div>

        <div className="sapnum__shots">
          <figure>
            <Image src="/images/sapnum/feed.jpg" width={1600} height={1075} alt="Лента SAPNUM: посты компаний, темы, ИИ-ассистент и чат" sizes="(max-width: 860px) 100vw, 640px" />
            <figcaption className="small">Лента: компании публикуют товары, услуги и кейсы</figcaption>
          </figure>
          <figure>
            <Image src="/images/sapnum/catalog.jpg" width={1600} height={1075} alt="Каталог товаров и услуг компаний на SAPNUM" sizes="(max-width: 860px) 100vw, 640px" />
            <figcaption className="small">Каталог товаров и услуг участников</figcaption>
          </figure>
          <figure>
            <Image src="/images/sapnum/companies.jpg" width={1600} height={1075} alt="Список компаний, зарегистрированных на SAPNUM" sizes="(max-width: 860px) 100vw, 640px" />
            <figcaption className="small">Компании, которые уже зарегистрированы</figcaption>
          </figure>
          <figure>
            <Image src="/images/sapnum/inside.jpg" width={1600} height={660} alt="Раздел «Что внутри» на sapnum.com: профиль компании, дашборд метрик, аналитик и обсуждения" sizes="(max-width: 860px) 100vw, 640px" />
            <figcaption className="small">
              Что внутри платформы. Подробнее на{" "}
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
