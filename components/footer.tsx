import Link from "next/link";
import { directions, company, photoCredits } from "@/lib/data";

const directionsKk: Record<string, string> = {
  "hedge-funds": "Хедж-қор",
  venture: "Венчурлік инвестициялар",
  it: "IT",
  media: "Медиабасылымдар",
  "real-estate": "Жылжымайтын мүлікке инвестиция",
  charity: "Қайырымдылық",
};

export function Footer({ lang = "ru", minimal = false, hideDirections = false, plainEmail = false }: { lang?: "ru" | "kk"; minimal?: boolean; hideDirections?: boolean; plainEmail?: boolean }) {
  const kk = lang === "kk";
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__grid">
          <div>
            <span className="logo">özgerim</span>
            <p style={{ marginTop: 12, maxWidth: "26em", color: "rgba(255,255,255,0.7)", fontSize: "0.95rem" }}>
              {kk ? "Қаржы, IT, медиа, жылжымайтын мүлік және әлеуметтік жобалар." : "Финансы, IT, медиа, недвижимость и социальные проекты."}
            </p>
          </div>
          {minimal ? null : (
            <>
          {hideDirections ? null : (
          <div>
            <h4>{kk ? "Бағыттар" : "Направления"}</h4>
            <ul>
              {directions.map((d) => (
                <li key={d.slug}>
                  <Link href={`/directions/${d.slug}`}>{kk ? directionsKk[d.slug] ?? d.title : d.title}</Link>
                </li>
              ))}
            </ul>
          </div>
          )}
          <div>
            <h4>{kk ? "Байланыс" : "Контакты"}</h4>
            <ul>
              <li>
                <span>{kk ? "Алматы · Лондон" : company.city}</span>
              </li>
              <li>
                {plainEmail ? <span>{company.email}</span> : <a href={`mailto:${company.email}`}>{company.email}</a>}
              </li>
              <li>
                <a href={company.whatsapp} target="_blank" rel="noopener noreferrer">
                  {company.phone}
                </a>
              </li>
            </ul>
          </div>
            </>
          )}
        </div>
        <p className="footer__credit">
          © {new Date().getFullYear()} Özgerim Holding. {kk ? photoCredits.replace("Фото:", "Фотосуреттер:") : photoCredits}
        </p>
      </div>
    </footer>
  );
}
