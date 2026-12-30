import Image from "next/image";
import { book, bookNewEra, bundleOrderUrl } from "@/lib/data";
import { tetradKz } from "@/lib/books-kz";
import { bundleLesson } from "@/lib/bundle-lesson";
import { BUNDLE_PRICE, formatTenge } from "@/lib/offer";
import { BundlePopup } from "@/components/bundle-popup";
import { Footer } from "@/components/footer";
import { TrackBookView, TrackedLink } from "@/components/tracked";

type Lang = "ru" | "kk";

// Страница комплекта для рекламы: /bundle и /kz/bundle.
// Просьба Магжана 30.12.2026: здесь нет ни слова о гранте и конкурсе, и человек не должен теряться по ссылкам.
// Подробности открываются окнами поверх страницы. Наружу ведут только WhatsApp и каталог SAPNUM:
// метка from=bundle показывает там кнопку «Вернуться на страницу книг».
const price = formatTenge(BUNDLE_PRICE);

const covers = {
  notebook: { src: "/images/bundle/notebook.webp", width: 629, height: 900 },
  faith: { src: "/images/bundle/faith.webp", width: 632, height: 899 },
  money: { src: "/images/bundle/nomad-money.webp", width: 630, height: 872 },
};

const content = {
  ru: {
    orderUrl: bundleOrderUrl,
    kicker: "Комплект из трёх книг",
    title: "Партнёры. Вера. Деньги.",
    lead: "Три книги для тех, кто строит своё дело. Вместе с ними год размещения вашей компании на SAPNUM и год в академии SAPNUM.",
    slogan: "Вырастим 10\u00a0000 международных предпринимателей из\u00a0Казахстана!",
    bonus: {
      label: "Приятный бонус",
      title: "Личный разбор и\u00a0консультация от\u00a0основателя холдинга Özgerim",
      who: "Для тех, кто хочет начать бизнес, или для действующих предпринимателей.",
      more: "Как проходит разбор",
      intro: "30 минут один на один, по телефону или в WhatsApp. Разбор входит в цену комплекта.",
      list: [
        { title: "До разбора", text: "После оплаты вы присылаете в WhatsApp, чем занимаетесь, примерные цифры за месяц и вопрос, который не получается решить. Договариваемся о времени." },
        { title: "Если бизнес уже работает", text: "Смотрим, откуда приходят деньги и куда уходят, и разбираем ваш вопрос." },
        { title: "Если бизнеса ещё нет", text: "Приходите с идеей. Посчитаем, сколько может остаться с одного клиента и как проверить спрос, прежде чем тратить деньги." },
        { title: "Что важно знать", text: "Одна покупка даёт один разбор. Проводим 15 разборов в месяц: если места заняты, запишем вас на следующий. Мы не обещаем инвестиций и не гарантируем рост продаж. То, что вы расскажете, мы не публикуем." },
      ],
    },
    priceLabel: "Всё вместе",
    priceNote: "Доставка книг по\u00a0Казахстану. Можно в\u00a0рассрочку Kaspi на\u00a012\u00a0месяцев.",
    buy: "Купить комплект",
    booksTitle: "Три книги",
    booksLead: "",
    more: "Подробнее о книге",
    langLabel: "Книга на русском языке.",
    catalogUrl: "https://sapnum.com/catalog?from=bundle",
    catalog: "Посмотреть каталог SAPNUM",
    lesson: "Прочитать пример урока",
    lessonNote: "Это один из трёх открытых уроков академии.",
    books: [
      {
        cover: covers.notebook,
        title: "Тетрадь в клетку",
        author: "Айбар Абилов, Каныш Абилов",
        lead: "Роман-дневник двух предпринимателей, дяди и племянника: от мешка сахара в 1992-м до бизнеса наших дней.",
        text: "Каныш начинал в девяностых, Айбар ведёт дело сегодня. На один и тот же вопрос у них часто два разных ответа.",
        more: { intro: ["Дядя и племянник вспоминают, как выбирали партнёров, что делали после предательства и как выходили на чужой рынок.", book.note], list: [...book.questions, bookNewEra[3], bookNewEra[4]] },
        points: ["Почему два часа за чаем стоили больше двух месяцев на заводе?", "Что такое «правило трёх чайников»?", "Как выбирать партнёра, прощать предательство и не терять лицо?"],
      },
      {
        cover: covers.faith,
        title: "Бог и ментальность бизнесмена",
        author: "Айбар Абилов",
        lead: "Как честная вера меняет то, как человек принимает решения, переносит потери и спит по ночам.",
        text: "Для тех, на ком всё держится и кому не с кем об этом поговорить.",
        more: { intro: ["Зарплаты, налоги, поставщик молчит третий день. Все вокруг уверены, что вы знаете, что делать.", "Эта книга о том, на что человек опирается в такие дни. Как честная вера меняет решения, помогает переносить потери и спать по ночам."], list: [] },
        points: [],
      },
      {
        cover: covers.money,
        title: "Код денег номадов",
        author: "Айбар Абилов",
        lead: "Как деньги двигались в степи, где не было банков, но был кредит.",
        text: "И чему это учит тех, кто ведёт дело сегодня.",
        more: { intro: ["В степи не было банков, но кредит был.", "Книга рассказывает, как двигались деньги у кочевников, как давали в долг и чему это учит тех, кто ведёт дело сегодня."], list: [] },
        points: [],
      },
    ],
    alt: (t: string) => `Обложка книги «${t}»`,
    extraTitle: "Что ещё в комплекте",
    extra: [
      {
        title: "Год вашей компании на SAPNUM",
        text: "SAPNUM — сайт, где у каждой компании своя страница, а товары и услуги собраны в одном каталоге. Вы показываете, что делаете, а заказчик ищет нужное и звонит вам сам. Число заказов не гарантируем.",
        src: "/images/sapnum/promo-search.jpg", w: 826, h: 668,
        alt: "Каталог SAPNUM: поиск товаров разных компаний",
      },
      {
        title: "Год в академии SAPNUM",
        text: "Короткие уроки на цифрах: идея, расчёт, типичная ошибка и задание. Сейчас открыты три урока, остальные скоро.",
        src: "/images/sapnum/promo-lesson.jpg", w: 780, h: 1328,
        alt: "Урок академии SAPNUM «Юнит-экономика на одном клиенте»",
      },
    ],
    authorKicker: "Айбар Абилов, герой и автор книг",
    authorTitle: "Имя и\u00a0лицо выдуманы. Бизнес настоящий",
    author: [
      "Айбар Абилов — псевдоним, лицо тоже вымышленное. За ним стоит основатель международного холдинга Özgerim.",
      "Финансовый бизнес холдинга работает во Франции, странах Африки и Казахстане. Ещё он развивает МФО, медиаиздания и IT.",
    ],
    fields: ["Финансы", "МФО", "Медиаиздания", "IT"],
    authorAlt: "Айбар Абилов, вымышленный герой и автор книг",
    howTitle: "Как купить",
    how: [
      { title: "Напишите нам в WhatsApp", text: "Кнопка откроет чат с готовым сообщением." },
      { title: "Оплатите, как удобно", text: "Через Kaspi, в рассрочку Kaspi на 12 месяцев или 100% через Freedom Bank, тогда мы выставим счёт." },
      { title: "Получите книги и доступ", text: "Книги доставим по Казахстану, страницу компании и академию откроем на год, о времени разбора договоримся в WhatsApp." },
    ],
    closeTitle: "Три книги, год на SAPNUM, год в\u00a0академии и\u00a0личный разбор",
  },
  kk: {
    orderUrl: `https://wa.me/77753928056?text=${encodeURIComponent("Сайттан жазып отырмын: 15 000 ₸ топтаманы (үш кітап, SAPNUM және академия) сатып алғым келеді")}`,
    kicker: "Үш кітаптан тұратын топтама",
    title: "Серіктестер. Сенім. Ақша.",
    lead: "Өз ісін құрып жүргендерге арналған үш кітап. Олармен бірге компанияңыз SAPNUM-да бір жыл орналасады және SAPNUM академиясына бір жылдық қолжетімділік аласыз.",
    slogan: "Қазақстаннан 10\u00a0000 халықаралық кәсіпкер өсіреміз!",
    bonus: {
      label: "Жағымды бонус",
      title: "Özgerim холдингінің негізін қалаушыдан жеке талдау және\u00a0кеңес",
      who: "Бизнес бастағысы келетіндерге немесе жұмыс істеп жүрген кәсіпкерлерге.",
      more: "Талдау қалай өтеді",
      intro: "Телефон немесе WhatsApp арқылы екеуара 30 минут. Талдау топтаманың бағасына кіреді.",
      list: [
        { title: "Талдауға дейін", text: "Төлемнен кейін немен айналысатыныңызды, бір айдағы шамамен алынған сандарды және шеше алмай жүрген сұрағыңызды WhatsApp-қа жібересіз. Уақытын келісеміз." },
        { title: "Бизнес жұмыс істеп тұрса", text: "Ақша қайдан келіп, қайда кететінін қарап, сұрағыңызды талдаймыз." },
        { title: "Бизнес әлі жоқ болса", text: "Идеяңызбен келіңіз. Бір клиенттен қанша қалуы мүмкін екенін есептейміз және ақша жұмсамас бұрын сұранысты қалай тексеруге болатынын қараймыз." },
        { title: "Білу маңызды", text: "Бір сатып алуға бір талдау кіреді. Айына 15 талдау өткіземіз: орын қалмаса, келесі айға жазамыз. Инвестиция уәде етпейміз және сатылымның өсуіне кепілдік бермейміз. Айтқаныңызды жарияламаймыз." },
      ],
    },
    priceLabel: "Барлығы бірге",
    priceNote: "Кітаптарды Қазақстан бойынша жеткіземіз. Kaspi арқылы 12\u00a0айға бөліп төлеуге болады.",
    buy: "Топтаманы сатып алу",
    booksTitle: "Үш кітап",
    booksLead: "Кітаптар орыс тілінде.",
    more: "Кітап туралы толығырақ",
    langLabel: "Кітап орыс тілінде.",
    catalogUrl: "https://sapnum.com/catalog?from=bundle-kk",
    catalog: "SAPNUM каталогын көру",
    lesson: "Сабақ үлгісін оқу",
    lessonNote: "Бұл академияның ашық үш сабағының бірі. Сабақ орыс тілінде.",
    books: [
      {
        cover: covers.notebook,
        title: "Тетрадь в клетку",
        author: "Айбар Әбілов, Қаныш Әбілов",
        lead: "Екі кәсіпкердің, ағасы мен жиенінің роман-күнделігі: 1992 жылғы бір қап қанттан бүгінгі бизнеске дейін.",
        more: { intro: ["Ағасы мен жиені серіктесті қалай таңдағанын, сатқындықтан кейін не істегенін және бөтен нарыққа қалай шыққанын еске алады.", "Шынайы оқиғаларға негізделген. Кейіпкерлердің есімдері өзгертілген."], list: tetradKz.questions },
        text: "Қаныш ісін тоқсаныншы жылдары бастаған, Айбар бизнесін бүгін жүргізіп отыр. Бір сұраққа екеуінің жауабы көбіне екі бөлек.",
        points: [],
      },
      {
        cover: covers.faith,
        title: "Бог и ментальность бизнесмена",
        author: "Айбар Әбілов",
        lead: "Адал сенім адамның шешім қабылдауын, шығынды көтеруін және түнгі ұйқысын қалай өзгертеді.",
        more: { intro: ["Жалақы, салық, жеткізуші үшінші күн үндемейді. Айналаңыздың бәрі не істеу керегін сіз білесіз деп сенеді.", "Бұл кітап адам ондай күндері неге сүйенетіні туралы. Адал сенім шешімді қалай өзгертеді, шығынды көтеруге және түнде тыныш ұйықтауға қалай көмектеседі."], list: [] },
        text: "Бәрі өзіне қарап тұрған, бірақ бұл туралы айтатын адамы жоқ кәсіпкерлерге.",
        points: [],
      },
      {
        cover: covers.money,
        title: "Код денег номадов",
        author: "Айбар Әбілов",
        lead: "Банк болмаған, бірақ несие болған далада ақша қалай айналған.",
        more: { intro: ["Далада банк болмаған, бірақ несие болған.", "Кітап көшпенділерде ақша қалай айналғанын, қарызды қалай бергенін және мұның бүгінгі іс иелеріне не үйрететінін айтады."], list: [] },
        text: "Және бұл бүгін іс жүргізіп жүргендерге не үйретеді.",
        points: [],
      },
    ],
    alt: (t: string) => `«${t}» кітабының мұқабасы`,
    extraTitle: "Топтамада тағы не бар",
    extra: [
      {
        title: "Компанияңыз SAPNUM-да бір жыл",
        text: "SAPNUM — әр компанияның өз парақшасы бар сайт, ал тауарлар мен қызметтер бір каталогқа жиналған. Сіз не істейтініңізді көрсетесіз, тапсырыс беруші керегін іздеп, өзі хабарласады. Тапсырыс санына кепілдік бермейміз.",
        src: "/images/sapnum/promo-search.jpg", w: 826, h: 668,
        alt: "SAPNUM каталогы: әр компанияның тауарларын іздеу",
      },
      {
        title: "SAPNUM академиясында бір жыл",
        text: "Сандарға негізделген қысқа сабақтар: идея, есеп, жиі кездесетін қате және тапсырма. Қазір үш сабақ ашық, қалғаны жақында. Сабақтар орыс тілінде.",
        src: "/images/sapnum/promo-lesson.jpg", w: 780, h: 1328,
        alt: "SAPNUM академиясының сабағы",
      },
    ],
    authorKicker: "Айбар Әбілов, кітаптардың кейіпкері әрі авторы",
    authorTitle: "Аты мен жүзі ойдан шығарылған. Бизнесі шынайы",
    author: [
      "Айбар Әбілов — бүркеншік ат, жүзі де ойдан шығарылған. Оның артында халықаралық Özgerim холдингінің негізін қалаушы тұр.",
      "Холдингтің қаржы бизнесі Францияда, Африка елдерінде және Қазақстанда жұмыс істейді. Сондай-ақ ол МҚҰ, медиабасылымдар мен IT бағытын дамытып келеді.",
    ],
    fields: ["Қаржы", "МҚҰ", "Медиабасылымдар", "IT"],
    authorAlt: "Айбар Әбілов, кітаптардың ойдан шығарылған кейіпкері әрі авторы",
    howTitle: "Қалай сатып алуға болады",
    how: [
      { title: "Бізге WhatsApp-қа жазыңыз", text: "Батырма дайын хабарламасы бар чатты ашады." },
      { title: "Ыңғайлы тәсілмен төлеңіз", text: "Kaspi арқылы, Kaspi-мен 12 айға бөліп немесе Freedom Bank арқылы 100%, онда төлем шотын жібереміз." },
      { title: "Кітаптар мен қолжетімділікті алыңыз", text: "Кітаптарды Қазақстан бойынша жеткіземіз, компания парақшасы мен академияны бір жылға ашамыз, талдау уақытын WhatsApp-та келісеміз." },
    ],
    closeTitle: "Үш кітап, SAPNUM-да және академияда бір\u00a0жыл, жеке\u00a0талдау",
  },
};

export function BundlePage({ lang = "ru" }: { lang?: Lang }) {
  const t = content[lang];
  const buy = (className: string) => (
    <TrackedLink event="InitiateCheckout" href={t.orderUrl} target="_blank" rel="noopener noreferrer" className={className}>
      {t.buy}
    </TrackedLink>
  );

  return (
    <>
      <TrackBookView />
      <main id="main" lang={lang} className="kitp">
        <section className="kitp-hero">
          <div className="wrap">
            <p className="logo kitp-logo">özgerim</p>
            <div className="kitp-hero__grid">
              <div className="kitp-card kitp-hero__text">
                <p className="small">{t.kicker}</p>
                <h1 className="kitp-h1">{t.title}</h1>
                <p className="body">{t.lead}</p>
              </div>
              <div className="kitp-stack">
                {[t.books[1], t.books[0], t.books[2]].map((b) => (
                  <Image key={b.title} {...b.cover} alt={t.alt(b.title)} preload sizes="(max-width: 860px) 44vw, 24vw" />
                ))}
              </div>
              <div className="kitp-card kitp-bonus">
                <p className="kitp-bonus__label"><span aria-hidden>🎁</span> {t.bonus.label}</p>
                <h2 className="kitp-h3">{t.bonus.title}</h2>
                <p>{t.bonus.who}</p>
                <BundlePopup lang={lang} title={t.bonus.title} label={t.bonus.more} footer={buy("kitp-btn")}>
                  <p>{t.bonus.intro}</p>
                  {t.bonus.list.map((x) => (
                    <section key={x.title}>
                      <h3>{x.title}</h3>
                      <p>{x.text}</p>
                    </section>
                  ))}
                </BundlePopup>
              </div>
              <div className="kitp-card kitp-hero__buy">
                <p className="small">{t.priceLabel}</p>
                <p className="kitp-price">{price}</p>
                <p className="small">{t.priceNote}</p>
                {buy("kitp-btn")}
              </div>
            </div>
            <p className="kitp-slogan">{t.slogan}</p>
          </div>
        </section>

        <section className="kitp-section">
          <div className="wrap">
            <h2 className="kitp-h2">{t.booksTitle}</h2>
            {t.booksLead ? <p className="body">{t.booksLead}</p> : null}
            <ul className="kitp-books">
              {t.books.map((b) => (
                <li key={b.title} className="kitp-card">
                  <Image {...b.cover} alt={t.alt(b.title)} sizes="(max-width: 860px) 40vw, 260px" />
                  <div>
                    <h3 className="kitp-h3">{b.title}</h3>
                    <p className="small">{b.author}</p>
                    <p className="kitp-books__lead">{b.lead}</p>
                    <p className="small">{b.text}</p>
                    {b.points.length ? (
                      <ul className="kitp-points">
                        {b.points.map((p) => (
                          <li key={p}>{p}</li>
                        ))}
                      </ul>
                    ) : null}
                    <BundlePopup lang={lang} title={b.title} label={t.more} footer={buy("kitp-btn")}>
                      <div className="kitp-pop__book">
                        <Image {...b.cover} alt={t.alt(b.title)} sizes="180px" />
                        <div>
                          <p className="small">{b.author}</p>
                          <p className="kitp-books__lead">{b.lead}</p>
                          <p className="small">{t.langLabel}</p>
                        </div>
                      </div>
                      {b.more.intro.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                      {b.more.list.map((q) => (
                        <section key={q.title}>
                          <h3>{q.title}</h3>
                          <p>{q.text}</p>
                        </section>
                      ))}
                    </BundlePopup>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="kitp-section">
          <div className="wrap">
            <div className="kitp-card kitp-author">
              <Image src="/images/bundle/aibar-suit.webp" width={464} height={1023} alt={t.authorAlt} sizes="(max-width: 860px) 60vw, 360px" />
              <div>
                <p className="small">{t.authorKicker}</p>
                <h2 className="kitp-h2">{t.authorTitle}</h2>
                {t.author.map((p) => (
                  <p key={p} className="body">{p}</p>
                ))}
                <ul className="kitp-tags">
                  {t.fields.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="kitp-section">
          <div className="wrap">
            <h2 className="kitp-h2">{t.extraTitle}</h2>
            <ul className="kitp-extra">
              {t.extra.map((x, i) => (
                <li key={x.title} className="kitp-card">
                  <Image src={x.src} width={x.w} height={x.h} alt={x.alt} sizes="(max-width: 860px) 92vw, 640px" />
                  <h3 className="kitp-h3">{x.title}</h3>
                  <p className="small">{x.text}</p>
                  {i === 0 ? (
                    // открываем в этой же вкладке: обратно ведёт кнопка на самом SAPNUM и «Назад» в браузере
                    <a href={t.catalogUrl} className="kitp-more">{t.catalog}</a>
                  ) : (
                    <BundlePopup lang={lang} title={bundleLesson.title} label={t.lesson} footer={buy("kitp-btn")}>
                      <p className="small">{t.lessonNote}</p>
                      <div lang="ru" className="kitp-pop__lesson">
                        <p>{bundleLesson.summary}</p>
                        {bundleLesson.blocks.map((b) => (
                          <section key={b.heading}>
                            <h3>{b.heading}</h3>
                            {b.text?.map((p) => <p key={p}>{p}</p>)}
                            {b.list ? (
                              <ul>
                                {b.list.map((p) => <li key={p}>{p}</li>)}
                              </ul>
                            ) : null}
                          </section>
                        ))}
                      </div>
                    </BundlePopup>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="buy" className="kitp-section">
          <div className="wrap">
            <h2 className="kitp-h2">{t.howTitle}</h2>
            <ol className="kitp-how">
              {t.how.map((h, i) => (
                <li key={h.title} className="kitp-card">
                  <span className="kitp-how__no" aria-hidden>{i + 1}</span>
                  <h3 className="kitp-h3">{h.title}</h3>
                  <p className="small">{h.text}</p>
                </li>
              ))}
            </ol>
            <div className="kitp-card kitp-close">
              <div>
                <h2 className="kitp-h3">{t.closeTitle}</h2>
                <p className="kitp-price">{price}</p>
              </div>
              {buy("kitp-btn")}
            </div>
          </div>
        </section>
      </main>
      <Footer lang={lang} hideDirections plainEmail />
      <TrackedLink event="InitiateCheckout" href={t.orderUrl} target="_blank" rel="noopener noreferrer" className="sticky-cta kitp-sticky">
        {t.buy} · {price}
      </TrackedLink>
    </>
  );
}
