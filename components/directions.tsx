import Image from "next/image";
import Link from "next/link";
import { directions, photos } from "@/lib/data";

export function Directions() {
  return (
    <section id="directions" className="section">
      <div className="wrap">
        <h2 className="h2 statement">
          Работа холдинга разделена на шесть направлений
        </h2>
        <div className="cards">
          {directions.map((d) => {
            const p = photos[d.slug as keyof typeof photos];
            return (
              <Link key={d.slug} href={`/directions/${d.slug}`} className="card">
                <div className="photo">
                  <Image
                    src={p.src}
                    width={p.w}
                    height={p.h}
                    alt={p.alt}
                    sizes="(max-width: 640px) 50vw, (max-width: 1100px) 33vw, 20vw"
                  />
                  <span className="tag">{d.short}</span>
                </div>
                <h3 className="h3">{d.title}</h3>
                <p className="small">{d.tagline}</p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
