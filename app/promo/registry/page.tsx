import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { rpc } from "@/lib/promo-db";

export const metadata: Metadata = { title: "Реестр участников розыгрыша", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function RegistryPage() {
  const rows = await rpc<[number, string][]>("public_registry");
  return (
    <>
      <Header />
      <main id="main" className="promo">
        <section className="section--deep promo__hero">
          <div className="wrap">
            <h1 className="h2 promo__title">Реестр участников</h1>
            <p className="small promo__gap">Номер участника и последние 4 цифры телефона.</p>
          </div>
        </section>
        <section className="section">
          <div className="wrap">
            {rows.length ? (
              <ul className="cab__registry">
                {rows.map(([n, last4]) => (
                  <li key={n}>№ {n} · •••• {last4}</li>
                ))}
              </ul>
            ) : (
              <p className="body">Реестр опубликуем перед прямым эфиром.</p>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
