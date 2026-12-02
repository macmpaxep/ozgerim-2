import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { bookPayment, bookPrice, company } from "@/lib/data";
import { booksAuthorKz as booksAuthor, bookOrderLinkKz as bookOrderLink, bookReceiptUrlKz as bookReceiptUrl, catalogKz as catalog, charityKz, getCatalogBookKz as getCatalogBook } from "@/lib/books-kz";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CopyCard } from "@/components/copy-card";
import { FounderShort } from "@/components/founder-short";

export function generateStaticParams() {
  return catalog.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata(props: PageProps<"/kz/books/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const b = getCatalogBook(slug);
  if (!b) return {};
  const title = `«${b.title}» кітабы — ${booksAuthor}`;
  return {
    title: `«${b.title}» кітабы`,
    description: b.tagline,
    alternates: { canonical: `${company.site}/kz/books/${b.slug}` },
    openGraph: {
      title,
      description: b.tagline,
      type: "website",
      locale: "kk_KZ",
      url: `${company.site}/kz/books/${b.slug}`,
      images: [{ url: b.cover, width: 928, height: 1152, alt: b.alt }],
    },
  };
}

export default async function BookItemPageKz(props: PageProps<"/kz/books/[slug]">) {
  const { slug } = await props.params;
  const b = getCatalogBook(slug);
  if (!b) notFound();
  const orderUrl = bookOrderLink(b.title);

  return (
    <>
      <Header lang="kk" action={{ href: orderUrl, label: "Тапсырыс беру" }} />
      <main id="main" lang="kk" className="bookpage">
        <section className="bookhero">
          <div className="wrap">
            <div className="bookhero__grid">
              <div data-enter>
                <p className="small bookhero__kicker">Özgerim баспасы · {booksAuthor}</p>
                <h1 className="h1">{b.title}</h1>
                <p className="body bookhero__lead">{b.tagline}</p>
                <p className="small bookhero__note">{charityKz}</p>
                <p className="bookhero__price">
                  {bookPrice} <span>· бүкіл Қазақстан бойынша жеткізу</span>
                </p>
                <div className="bookhero__cta">
                  <a href={orderUrl} target="_blank" rel="noopener noreferrer" className="pill pill--glass">
                    Кітапқа тапсырыс беру
                  </a>
                  <Link href="/kz/books" className="pill pill--glass">
                    <ArrowLeft size={14} /> Барлық кітаптар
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
                <p className="small">Танысуға арналған үзінді</p>
                <h2 className="h2">Кітаптан</h2>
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
              <h2 className="h2">Кітапты қалай сатып алуға болады</h2>
              <p className="buy__price">{bookPrice}</p>
              <p className="body">Бүкіл Қазақстан бойынша жеткізу.</p>
              <p className="body">Картаға {bookPrice} аударып, чекті WhatsApp-қа жіберіңіз.</p>
            </div>
            <div className="buy__pay">
              <CopyCard card={bookPayment.card} holder={bookPayment.holder} lang="kk" />
              <p className="small buy__note">
                Қазақстанда заңды тұлғалардың шоттарынан ақша жоғалуына байланысты біз уақытша заңды тұлға шотына төлем қабылдай алмаймыз.
              </p>
              <a href={bookReceiptUrl} target="_blank" rel="noopener noreferrer" className="pill">
                Чек жіберу
              </a>
            </div>
          </div>
        </section>

        <FounderShort onlyAuthor lang="kk" />

        <section className="section section--deep">
          <div className="wrap bookend">
            <h2 className="h2">«{b.title}» кітабын оқығыңыз келе ме?</h2>
            <p className="body">Бізге WhatsApp-қа жазыңыз — кітапты қалай сатып алуға болатынын айтамыз.</p>
            <div className="bookend__actions">
              <a href={orderUrl} target="_blank" rel="noopener noreferrer" className="pill">
                Кітапқа тапсырыс беру
              </a>
              <a href="#buy" className="pill">
                Аударыммен төлеу
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer lang="kk" />
      <a href={orderUrl} target="_blank" rel="noopener noreferrer" className="sticky-cta">
        WhatsApp-та тапсырыс беру
      </a>
    </>
  );
}
