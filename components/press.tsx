import { ArrowUpRight } from "lucide-react";
import { media } from "@/lib/data";

const mediaKk: typeof media = [
  {
    ...media[0],
    title: "Айбар Әбілов",
    kind: "Бизнес-портал",
    lead: "Özgerim Holding президенті, венчурлік инвестор",
    text: "Айбар Әбілов — Özgerim Holding холдингінің президенті және венчурлік инвестор. Оның басшылығымен холдинг алты бағытты біріктіреді: хедж-қорлар, венчурлік инвестициялар, жылжымайтын мүлікке инвестиция, құрылыс, қайырымдылық және кітап басып шығару.",
  },
  {
    ...media[1],
    kind: "Бизнес-портал",
    lead: "Инвестициялық холдинг: қорлар, жылжымайтын мүлік, құрылыс",
    text: "Алматы мен Лондонда кеңселері бар инвестициялық холдинг. Холдинг алты бағытты біріктіреді, ал оны Айбар Әбілов басқарады.",
  },
];

export function Press({ linked = true, lang = "ru" }: { linked?: boolean; lang?: "ru" | "kk" }) {
  const list = lang === "kk" ? mediaKk : media;
  return (
    <section id="press" className="section section--soft">
      <div className="wrap">
        <h2 className="h2 press__title">{lang === "kk" ? "БАҚ біз туралы не жазады?" : "Что пишут о нас в медиа?"}</h2>
        <ul className="press">
          {list.map((m) => (
            <li key={m.title}>
              {linked ? (
                <a href={m.url} target="_blank" rel="noopener noreferrer" className="press__item">
                  <PressBody m={m} />
                  <span className="press__more">
                    {lang === "kk" ? `${m.source} сайтынан оқу` : `Читать на ${m.source}`} <ArrowUpRight size={16} aria-hidden />
                  </span>
                </a>
              ) : (
                <div className="press__item press__item--static">
                  <PressBody m={m} />
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function PressBody({ m }: { m: (typeof media)[number] }) {
  return (
    <>
      <span className="small">
        {m.source} | {m.kind}
      </span>
      <h3 className="h3">{m.title}</h3>
      <p className="press__lead">{m.lead}</p>
      <p className="small">{m.text}</p>
    </>
  );
}
