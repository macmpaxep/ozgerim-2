import Image from "next/image";
import Link from "next/link";
import { book, bookOrderUrl } from "@/lib/data";

type QA = { title: string; text: string };
import { TrackedLink } from "@/components/tracked";

export function Book() {
  return (
    <section id="book" className="section">
      <div className="wrap">
        <div className="bookhead">
          <Link href="/book" className="photo bookhead__photo bookhead__photo--flat" aria-label={`Книга «${book.title}» — страница книги`}>
            <Image
              src="/images/tetrad-cover.webp"
              width={1333}
              height={2000}
              alt={`Обложка книги «${book.title}»`}
              sizes="(max-width: 860px) 100vw, 420px"
            />
          </Link>
          <div className="bookhead__text">
            <p className="small">Издательство Özgerim</p>
            <h2 className="h2" style={{ marginTop: 8 }}>
              <Link href="/book" className="bookhead__title">
                Книга «{book.title}»
              </Link>
            </h2>
            <p className="body" style={{ marginTop: 20, color: "var(--ink)" }}>
              {book.subtitle}
            </p>
            <p className="small" style={{ marginTop: 16 }}>
              {book.note}
            </p>
            <p className="small" style={{ marginTop: 16 }}>
              Авторы: {book.authors}
            </p>
            <div style={{ marginTop: 32 }}>
              <TrackedLink event="InitiateCheckout" product="tetrad" href={bookOrderUrl} target="_blank" rel="noopener noreferrer" className="pill">
                Заказать книгу
              </TrackedLink>
            </div>
          </div>
        </div>

        <Questions />
      </div>
    </section>
  );
}

export function Questions({ extra = [] }: { extra?: QA[] }) {
  return (
    <div className="qa">
          <div className="qa__head">
            <h3 className="h2">{book.questionsTitle}</h3>
            <p className="small">{book.questionsLead}</p>
          </div>
          <ol className="qa__list">
            {[...book.questions, ...extra].map((q, i) => (
              <li key={q.title}>
                <span className="qa__no">0{i + 1}</span>
                <h4 className="h3">{q.title}</h4>
                <p className="small">{q.text}</p>
              </li>
            ))}
          </ol>
        </div>
  );
}
