export type CatalogBook = {
  slug: string;
  title: string;
  tagline: string;
  cover: string;
  alt: string;
};

export const booksAuthor = "Айбар Абилов";

export const catalog: CatalogBook[] = [
  {
    slug: "find-your-mission",
    title: "Найди свою миссию",
    tagline: "Замени слово «провал» на «опыт» и посмотри, куда тебя всё это время вела дорога.",
    cover: "/images/books/find-your-mission.jpg",
    alt: "Книга «Найди свою миссию» Айбара Абилова",
  },
  {
    slug: "quantum-thinking-ai",
    title: "Квантовое мышление в эпоху ИИ",
    tagline: "Машина отвечает за секунды. Не торопись соглашаться, пока видел только одну дорогу.",
    cover: "/images/books/quantum-thinking-ai.jpg",
    alt: "Книга «Квантовое мышление в эпоху ИИ» Айбара Абилова",
  },
  {
    slug: "money-and-tengri",
    title: "Деньги и Тенгри",
    tagline: "О том, как наши предки обращались с достатком и почему первая доля всегда уходила не себе.",
    cover: "/images/books/money-and-tengri.jpg",
    alt: "Книга «Деньги и Тенгри» Айбара Абилова",
  },
  {
    slug: "nomad-money-code",
    title: "Код денег номадов",
    tagline: "Как деньги двигались в степи, где не было банков, но был кредит.",
    cover: "/images/books/nomad-money-code.jpg",
    alt: "Книга «Код денег номадов» Айбара Абилова",
  },
  {
    slug: "god-and-businessman",
    title: "Бог и ментальность бизнесмена",
    tagline: "Как честная вера меняет то, как человек принимает решения, переносит потери и спит по ночам.",
    cover: "/images/books/god-and-businessman.jpg",
    alt: "Книга «Бог и ментальность бизнесмена» Айбара Абилова",
  },
  {
    slug: "masculine-feminine-energy",
    title: "Мужская и женская энергия в эпоху капитализма",
    tagline: "Две силы, которые есть в каждом из нас, и что бывает, когда одну из них задавили.",
    cover: "/images/books/masculine-feminine-energy.jpg",
    alt: "Книга «Мужская и женская энергия в эпоху капитализма» Айбара Абилова",
  },
  {
    slug: "find-talents-be-atlas",
    title: "Как найти в себе таланты и стать атлантом?",
    tagline: "Талант редко похож на талант: чаще это то, что даётся вам легко и потому кажется неважным.",
    cover: "/images/books/find-talents-be-atlas.jpg",
    alt: "Книга «Как найти в себе таланты и стать атлантом?» Айбара Абилова",
  },
  {
    slug: "spoiled-nephew",
    title: "Откровения избалованного племянника и уроки его дяди",
    tagline: "Для тех, кому всё досталось слишком легко, и для тех, кто растит таких, каким был автор.",
    cover: "/images/books/spoiled-nephew.jpg",
    alt: "Книга «Откровения избалованного племянника и уроки его дяди» Айбара Абилова",
  },
  {
    slug: "recover-after-failure",
    title: "Как восстановиться после провалов?",
    tagline: "Что делать в первые сорок дней после провала и как отличить урок от оправдания.",
    cover: "/images/books/recover-after-failure.jpg",
    alt: "Книга «Как восстановиться после провалов?» Айбара Абилова",
  },
];

export function getCatalogBook(slug: string) {
  return catalog.find((b) => b.slug === slug);
}

export function bookOrderLink(title: string) {
  return `https://wa.me/77753928056?text=${encodeURIComponent(`Здравствуйте! Расскажите, пожалуйста, про книгу «${title}»: о чём она и как её получить?`)}`;
}
