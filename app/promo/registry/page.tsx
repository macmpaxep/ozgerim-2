import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import registry from "@/config/registry.json";

export const metadata: Metadata = { title: "Реестр участников розыгрыша", robots: { index: false } };

export default function RegistryPage() {
  const rows = registry as [number, string][];
  return (
    <>
      <Header />
      <main id="main" className="promo">
        <section className="section--deep promo__hero">
          <div className="wrap">
            <h1 className="h2 promo__title">Реестр участников</h1>
            <p className="small promo__gap">ID участника и последние 4 цифры телефона.</p>
          </div>
        </section>
        <section className="section">
          <div className="wrap">
            {rows.length ? (
              <table className="cab__table">
                <thead>
                  <tr>
                    <th scope="col">ID участника</th>
                    <th scope="col">Последние 4 цифры телефона</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map(([n, last4]) => (
                    <tr key={n}>
                      <td>{n}</td>
                      <td>•••• {last4}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p className="body">Розыгрыш снят с сайта 29.12.2026, реестр не публикуется.</p>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
