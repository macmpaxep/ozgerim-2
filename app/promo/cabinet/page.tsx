import type { Metadata } from "next";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { LoginForm, ShareTools } from "@/components/cabinet";
import { company } from "@/lib/data";
import { rpc } from "@/lib/promo-db";
import { leftText } from "@/lib/promo-text";
import { logout } from "./actions";

export const metadata: Metadata = { title: "Личный кабинет участника", robots: { index: false, follow: false } };

const CABINET_ENABLED = false;

type Cabinet = {
  name: string;
  code: string;
  numbers: { number: number; kind: "book" | "ref" }[];
  friends: number;
  rank: number | null;
  sold: number;
};

export default async function CabinetPage() {
  // Кабинет выключен, пока нет хостинга в Казахстане. Чтобы вернуть, уберите эту строку и откройте функции в базе.
  if (!CABINET_ENABLED) notFound();

  const token = (await cookies()).get("promo_session")?.value;
  const me = token ? await rpc<Cabinet | null>("participant_cabinet", { p_token: token }) : null;

  return (
    <>
      <Header />
      <main id="main" className="promo">
        <section className="section--deep promo__hero">
          <div className="wrap">
            <p className="small promo__kicker">Розыгрыш ÖZGERIM</p>
            <h1 className="h2 promo__title">{me ? `${me.name}, это ваш кабинет` : "Личный кабинет участника"}</h1>
          </div>
        </section>
        <section className="section">
          <div className="wrap cab">
            {!me ? (
              <LoginForm />
            ) : (
              <>
                <div className="cab__card">
                  <h2 className="h3">Мои номера участника</h2>
                  {me.numbers.length ? (
                    <ul className="cab__numbers">
                      {me.numbers.map((n) => (
                        <li key={n.number}>
                          № {n.number}
                          {n.kind === "ref" ? <span className="small">за друга</span> : null}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="small promo__gap">Действующих номеров нет: заказ возвращён или ещё не оплачен.</p>
                  )}
                </div>

                <div className="cab__card">
                  <h2 className="h3">Мой промокод</h2>
                  <p className="cab__code">{me.code}</p>
                  <p className="small">Друзей купили по коду: {me.friends}</p>
                  <p className="small">Место в рейтинге: {me.rank ?? "появится после первого друга"}</p>
                  <ShareTools code={me.code} link={`${company.site}/?ref=${me.code}`} counter={leftText("ru", me.sold)} />
                </div>

                <form action={logout}>
                  <button type="submit" className="pill">Выйти</button>
                </form>
              </>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
