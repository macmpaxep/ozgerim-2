import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { bookPayment, bookPrice, bookReceiptUrl, company } from "@/lib/data";
import { booksAuthor, bookOrderLink, catalog, getCatalogBook } from "@/lib/books";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CopyCard } from "@/components/copy-card";
import { FounderShort } from "@/components/founder-short";

export function generateStaticParams() {
  return catalog.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata(props: PageProps<"/books/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const b = getCatalogBook(slug);
  if (!b) return {};
  const title = `Книга «${b.title}» — ${booksAuthor}`;
  return {
    title: `Книга «${b.title}»`,
    description: b.tagline,
    alternates: { canonical: `${company.site}/books/${b.slug}` },
    openGraph: {
      title,
      description: b.tagline,
      type: "website",
      locale: "ru_RU",
      url: `${company.site}/books/${b.slug}`,
      images: [{ url: b.cover, width: 928, height: 1152, alt: b.alt }],
    },
  };
}

export default async function BookItemPage(props: PageProps<"/books/[slug]">) {
  const { slug } = await props.params;
  const b = getCatalogBook(slug);
  if (!b) notFound();
  const orderUrl = bookOrderLink(b.title);

  return (
    <>
      <Header action={{ href: orderUrl, label: "Заказать книгу" }} />
      <main id="main" className="bookpage">
        <section className="bookhero">
          <div className="wrap">
            <div className="bookhero__grid">
              <div data-enter>
                <p className="small bookhero__kicker">Издательство Özgerim · {booksAuthor}</p>
                <h1 className="h1">{b.title}</h1>
                <p className="body bookhero__lead">{b.tagline}</p>
                <p className="small bookhero__note">10% от дохода с продаж книги идёт нуждающимся и приютам для животных.</p>
                <p className="bookhero__price">
                  {bookPrice} <span>· доставка по всему Казахстану</span>
                </p>
                <div className="bookhero__cta">
                  <a href={orderUrl} target="_blank" rel="noopener noreferrer" className="pill pill--glass">
                    Заказать книгу
                  </a>
                  <Link href="/books" className="pill pill--glass">
                    <ArrowLeft size={14} /> Все книги
                  </Link>
                </div>
              </div>
              <div className="photo bookhero__photo bookhero__photo--cover" data-enter>
                <Image src={b.cover} width={928} height={1152} alt={b.alt} priority sizes="(max-width: 860px) 100vw, 440px" />
              </div>
            </div>
          </div>
        </section>

        <section className="section section--excerpt">
          <div className="wrap">
            <div className="excerpt">
              <div className="excerpt__head">
                <p className="small">Ознакомительный отрывок</p>
                <h2 className="h2">Из книги</h2>
              </div>
              <div className="excerpt__text">
                {b.excerpt.map((p, i) => (
                  <p key={i} className="body">
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="buy" className="section section--soft">
          <div className="wrap buy">
            <div className="buy__head">
              <h2 className="h2">Как купить книгу</h2>
              <p className="buy__price">{bookPrice}</p>
              <p className="body">Доставка по всему Казахстану.</p>
              <p className="body">Переведите {bookPrice} на карту и пришлите чек в WhatsApp.</p>
            </div>
            <div className="buy__pay">
              <CopyCard card={bookPayment.card} holder={bookPayment.holder} />
              <p className="small buy__note">
                Из-за пропажи денег со счётов юридических лиц в Казахстане мы временно не можем
                принимать оплату на юридический счёт.
              </p>
              <a href={bookReceiptUrl} target="_blank" rel="noopener noreferrer" className="pill">
                Выслать чек
              </a>
            </div>
          </div>
        </section>

        <FounderShort onlyAuthor />

        <section className="section section--deep">
          <div className="wrap bookend">
            <h2 className="h2">Хотите прочитать «{b.title}»?</h2>
            <p className="body">Напишите нам в WhatsApp — подскажем, как купить книгу.</p>
            <div className="bookend__actions">
              <a href={orderUrl} target="_blank" rel="noopener noreferrer" className="pill">
                Заказать книгу
              </a>
              <a href="#buy" className="pill">
                Оплатить переводом
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <a href={orderUrl} target="_blank" rel="noopener noreferrer" className="sticky-cta">
        Заказать книгу в WhatsApp
      </a>
    </>
  );
}
