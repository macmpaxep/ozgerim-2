import { promo } from "@/config/promo";

export const num = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");

// «До розыгрыша квартиры осталась 1 книга / 2 книги / 5 книг»
export function leftText(lang: "ru" | "kk", sold: number) {
  const left = Math.max(0, promo.goal - sold);
  if (lang === "kk") return left ? `Пәтер ұтысына дейін ${num(left)} кітап қалды` : "Барлық кітап сатылды — пәтерді ойнатамыз";
  if (!left) return "Все книги проданы — разыгрываем квартиру";
  const form = new Intl.PluralRules("ru-RU").select(left);
  const verb = form === "one" ? "осталась" : "осталось";
  const word = form === "one" ? "книга" : form === "few" ? "книги" : "книг";
  return `До розыгрыша квартиры ${verb} ${num(left)} ${word}`;
}
