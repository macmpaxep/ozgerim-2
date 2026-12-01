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
    text: "Президент холдинга Özgerim Holding и венчурный инвестор. Под его руководством холдинг объединяет шесть направлений: хедж-фонды, венчурные инвестиции, недвижимость, строительство, благотворительность и издание книг.",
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

export function FounderShort({ onlyAuthor = false }: { onlyAuthor?: boolean }) {
  const list = onlyAuthor ? people.slice(0, 1) : people;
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
              {(onlyAuthor ? p.roles.filter((r) => !r.startsWith("Со-автор")) : p.roles).map((r) => (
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
