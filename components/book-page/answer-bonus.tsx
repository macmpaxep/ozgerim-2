"use client";

import { useSyncExternalStore } from "react";
import { bonuses } from "@/config/bonuses";

const end = Date.parse(`${bonuses.endDate}T23:59:59.999+05:00`);
const subscribe = (cb: () => void) => {
  const id = setInterval(cb, 60000);
  return () => clearInterval(id);
};
const active = () => Date.now() < end;

const fullDate = `${new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "long", timeZone: "UTC" }).format(new Date(bonuses.endDate))} ${bonuses.endDate.slice(0, 4)} года`;

// Бонус «личный ответ автора»: до конца акции. После даты остаётся только письмо и QR-код.
export function AnswerBonus() {
  const on = useSyncExternalStore(subscribe, active, () => true) && bonuses.personalAnswer;
  return (
    <section id="bonus" className="bk-section">
      <div className="bk-wrap">
        <div className="bk-bonus">
          <h2 className="bk-h2">{on ? "Автор лично ответит на ваш вопрос о бизнесе" : "Письмо от автора и QR-код внутри"}</h2>
          {on ? (
            <p className="bk-text">
              Пришлите автору один вопрос о своём деле или идее, и он ответит лично. Действует для покупателей до {fullDate}.
            </p>
          ) : null}
          <p className="bk-text">
            Внутри книги лежит письмо от автора и QR-код на бонусные материалы, которых нет в открытом доступе.
          </p>
        </div>
      </div>
    </section>
  );
}
