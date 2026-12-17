"use client";

import { useSyncExternalStore } from "react";
import { Gift, Globe, MessageCircle, Percent, Users } from "lucide-react";
import { bonuses } from "@/config/bonuses";
import { bookValue, track } from "@/lib/pixel";

const { texts } = bonuses;

// Страницы собираются заранее, поэтому дату проверяем ещё и в браузере:
// акция закончится вовремя без повторного деплоя.
const isRunning = () => Date.now() < Date.parse(`${bonuses.endDate}T23:59:59.999+05:00`);
const subscribe = () => () => {};
const useAnswerActive = () => useSyncExternalStore(subscribe, isRunning, () => true) && bonuses.personalAnswer;

const dayMonth = new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "long", timeZone: "UTC" }).format(
  new Date(bonuses.endDate),
);
const fullDate = `${dayMonth} ${bonuses.endDate.slice(0, 4)} года`;

export function BookBonuses({
  title,
  first,
  subtitle = texts.subtitle,
  heading = texts.title,
  button = texts.button,
  message = texts.message.replace("{title}", title),
}: {
  title: string;
  first?: string;
  subtitle?: string;
  heading?: string;
  button?: string;
  message?: string;
}) {
  const answer = useAnswerActive();

  const items = [
    first && { Icon: Globe, text: first },
    bonuses.surprise && { Icon: Gift, text: texts.surprise },
    answer && { Icon: MessageCircle, text: texts.personalAnswer.replace("{date}", fullDate) },
    bonuses.readersChat && { Icon: Users, text: texts.readersChat },
    bonuses.discount && { Icon: Percent, text: texts.discount.replace("{DISCOUNT}", String(bonuses.discount)) },
  ].filter((i) => !!i);

  if (items.length === 0) return null;

  const url = `https://wa.me/${bonuses.whatsapp}?text=${encodeURIComponent(message)}`;

  return (
    <aside className="bonuses" aria-label={heading}>
      <h2 className="h3">{heading}</h2>
      <p className="small bonuses__lead">{subtitle}</p>
      <ul>
        {items.map(({ Icon, text }) => (
          <li key={text} className="small">
            <Icon size={18} strokeWidth={1.5} aria-hidden />
            <span>{text}</span>
          </li>
        ))}
      </ul>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="pill pill--glass"
        onClick={() => {
          if (/комплект|топтама/i.test(button)) track("InitiateCheckout", bookValue());
          track("Contact");
        }}
      >
        {button}
      </a>
    </aside>
  );
}

export function BonusAnnounce() {
  const answer = useAnswerActive();
  const text =
    bonuses.surprise && answer
      ? texts.announce
      : bonuses.surprise
        ? texts.announceSurpriseOnly
        : answer
          ? texts.announceAnswerOnly
          : null;

  return text ? <p className="body bookhero__lead">{text.replace("{date}", dayMonth)}</p> : null;
}
