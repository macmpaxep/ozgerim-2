"use client";

import Image from "next/image";
import { useRef, useState } from "react";

export type Spread = { src: string; alt: string };

// Листается пальцем (прокрутка с привязкой), по нажатию открывается на весь экран.
export function Spreads({ items }: { items: Spread[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  function open(i: number) {
    setIndex(i);
    dialog.current?.showModal();
    // дождаться отрисовки диалога, потом прокрутить к нужному развороту
    requestAnimationFrame(() => {
      const t = track.current;
      if (t) t.scrollTo({ left: i * t.clientWidth, behavior: "instant" as ScrollBehavior });
    });
  }

  function step(dir: 1 | -1) {
    const t = track.current;
    if (t) t.scrollBy({ left: dir * t.clientWidth, behavior: "smooth" });
  }

  return (
    <>
      <div className="bk-spreads" tabIndex={0} aria-label="Развороты книги, листайте вбок">
        {items.map((s, i) => (
          <button key={s.src} type="button" className="bk-spread" onClick={() => open(i)} aria-label={`Открыть разворот ${i + 1} на весь экран`}>
            <Image src={s.src} alt={s.alt} fill sizes="(max-width: 760px) 86vw, 560px" style={{ objectFit: "cover" }} />
          </button>
        ))}
      </div>

      <dialog
        ref={dialog}
        className="bk-lb"
        aria-label="Развороты книги"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current?.close();
        }}
      >
        <button type="button" className="bk-lb__close" onClick={() => dialog.current?.close()} aria-label="Закрыть">
          ×
        </button>
        <div ref={track} className="bk-lb__track">
          {items.map((s, i) => (
            <figure key={s.src} className="bk-lb__slide">
              {/* картинка в полном размере подгружается только когда диалог открыт */}
              {index >= 0 ? <Image src={s.src} alt={s.alt} fill sizes="100vw" style={{ objectFit: "contain" }} loading="lazy" /> : null}
              <figcaption className="bk-lb__no">
                {i + 1} / {items.length}
              </figcaption>
            </figure>
          ))}
        </div>
        {items.length > 1 ? (
          <div className="bk-lb__nav">
            <button type="button" onClick={() => step(-1)} aria-label="Предыдущий разворот">
              ←
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Следующий разворот">
              →
            </button>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
