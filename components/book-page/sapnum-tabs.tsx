"use client";

import Image from "next/image";
import { useId, useState } from "react";

const NB = " ";

const tabs = [
  {
    id: "starters",
    label: "Начинаю",
    kicker: "Если вы только начинаете",
    title: "Академия SAPNUM: практическое обучение бизнесу",
    text: "Продажи, финансы, команда и масштабирование на реальных международных кейсах.",
    price: `Обычно 450${NB}000${NB}₸, с книгой бесплатно`,
    note: "Раздел запускается, доступ у вас будет с первого дня.",
    items: [
      ["Помощь на старте", "Поддержка, пока вы открываете своё дело."],
      ["Выход на инвесторов", "Показываете свой проект тем, кто готов вложиться."],
      ["Реклама вашего дела", "Про ваш бизнес узнают пользователи SAPNUM."],
    ],
  },
  {
    id: "owners",
    label: "Уже веду бизнес",
    kicker: "Если у вас уже есть бизнес",
    title: "Год размещения вашей компании на SAPNUM",
    text: "Профиль компании видят предприниматели и клиенты платформы.",
    price: `Обычно размещение стоит 144${NB}000${NB}₸`,
    note: "",
    items: [
      ["Ваш бизнес на платформе 12 месяцев", "Профиль компании видят предприниматели и клиенты SAPNUM."],
      ["Аналитика бизнеса", "Цифры по вашему делу в одном месте."],
      ["Рекламные возможности", "Продвижение среди пользователей платформы."],
      ["Общение с предпринимателями", "Новые знакомства и обмен опытом."],
    ],
  },
] as const;

// Одна карточка с двумя вкладками вместо двух больших блоков.
export function SapnumTabs() {
  const [active, setActive] = useState(0);
  const uid = useId();
  const t = tabs[active];

  function onKey(e: React.KeyboardEvent) {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      const next = (active + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length;
      setActive(next);
      document.getElementById(`${uid}-tab-${next}`)?.focus();
    }
  }

  return (
    <div className="bk-sapnum">
      <div role="tablist" aria-label="Для кого бонус" className="bk-tabs" onKeyDown={onKey}>
        {tabs.map((x, i) => (
          <button
            key={x.id}
            id={`${uid}-tab-${i}`}
            role="tab"
            type="button"
            aria-selected={i === active}
            aria-controls={`${uid}-panel`}
            tabIndex={i === active ? 0 : -1}
            className="bk-tab"
            onClick={() => setActive(i)}
          >
            {x.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${uid}-panel`} aria-labelledby={`${uid}-tab-${active}`} className="bk-sapnum__panel">
        <p className="bk-sapnum__kicker">{t.kicker}</p>
        <h3 className="bk-h3">{t.title}</h3>
        <p className="bk-text">{t.text}</p>
        <p className="bk-sapnum__price">{t.price}</p>
        {t.note ? <p className="bk-small">{t.note}</p> : null}
        <ul className="bk-list">
          {t.items.map(([a, b]) => (
            <li key={a}>
              <b>{a}</b>
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>
      <details className="bk-more">
        <summary>Как выглядит платформа</summary>
        <Image src="/images/sapnum/feed.jpg" width={1600} height={1075} alt="Лента SAPNUM: посты компаний, темы, ИИ-ассистент и чат" sizes="(max-width: 760px) 92vw, 640px" loading="lazy" />
        <p className="bk-small">
          Подробнее на{" "}
          <a href="https://sapnum.com/feed" target="_blank" rel="noopener noreferrer">
            sapnum.com/feed
          </a>
        </p>
      </details>
    </div>
  );
}
