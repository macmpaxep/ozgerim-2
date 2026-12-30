import Image from "next/image";
import { coauthor, person } from "@/lib/data";

// Короткий блок об авторах — для страницы книги
const people = [
  {
    kicker: "Об авторе",
    name: person.name,
    roles: person.roles,
    photo: person.photo,
    focus: "50% 50%",
    text: person.bio[0],
  },
  {
    kicker: "Об авторе",
    name: coauthor.name,
    roles: coauthor.roles,
    photo: coauthor.photo,
    focus: "62% 38%",
    text: coauthor.text,
  },
];

const peopleKk: typeof people = [
  {
    ...people[0],
    name: "Айбар Әбілов",
    kicker: "Автор туралы",
    roles: ["Özgerim негізін қалаушының бүркеншік аты", "«Торкөз дәптер» кітабының тең авторы"],
    text: "Айбар Әбілов — бүркеншік ат, жүзі де ойдан шығарылған. Оның артында Özgerim холдингінің негізін қалаушы тұр. Ол Францияда, Африка елдерінде және Қазақстанда қаржы бизнесін, сондай-ақ IT мен медиа бағытын дамытып келеді.",
  },
  {
    ...people[1],
    name: "Қаныш Әбілов",
    kicker: "Автор туралы",
    roles: ["«Торкөз дәптер» кітабының тең авторы"],
    text: "Қаныш Әбілов — қазақстандық кәсіпкер, инвестор және өнеркәсіпші, Özgerim Holding негізін қалаушы және директорлар кеңесінің төрағасы. 1946 жылы Қарағандыда туған, өнеркәсіп кәсіпорындарында инженер және басшы болып жұмыс істеген. 1992 жылы, 46 жасында, шамамен 35 000 доллар капиталы бар шағын сауда компаниясын ашып, оны отыз жылда 14 елде жұмыс істейтін, түсімі 2,4 млрд доллар және 8 500-ге жуық қызметкері бар халықаралық бизнес-топқа айналдырды. Оның философиясы үш қағидатқа сүйенді: ұзақ мерзімді инвестиция, жеке жауапкершілік және бедел. Ұстамды, жариялылық пен көзге түсетін сән-салтанаттан аулақ жан делдалдықтан табыс табудан гөрі нақты активтерге иелік етуді жөн көрді. Қайырымдылық қорын және техникалық мамандықтардың 1 200-ден астам студенті өткен стипендиялық бағдарламаны құрды.",
  },
];

export function FounderShort({ onlyAuthor = false, lang = "ru" }: { onlyAuthor?: boolean; lang?: "ru" | "kk" }) {
  const all = lang === "kk" ? peopleKk : people;
  const list = onlyAuthor ? all.slice(0, 1) : all;
  return (
    <section className="section">
      <div className={`wrap fshort${onlyAuthor ? " fshort--single" : ""}`}>
        {list.map((p) => (
          <article key={p.name} className="fperson">
            <div className="photo fperson__photo">
              <Image
                src={p.photo}
                width={900}
                height={1125}
                alt={p.name}
                sizes="(max-width: 860px) 80vw, 320px"
                style={{ objectPosition: p.focus }}
              />
            </div>
            <p className="small">{p.kicker}</p>
            <h2 className="h2">{p.name}</h2>
            <ul className="roles small">
              {(onlyAuthor ? p.roles.filter((r) => !r.includes("Тетрадь в клетку") && !r.includes("Торкөз дәптер")) : p.roles).map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            <p className="body">{p.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
