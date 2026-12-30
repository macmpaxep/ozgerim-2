"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";

const text = {
  ru: { close: "Закрыть", back: "Вернуться на страницу" },
  kk: { close: "Жабу", back: "Параққа оралу" },
};

// Кнопка, которая открывает подробности окном поверх страницы комплекта: покупатель с неё не уходит.
export function BundlePopup({ lang, title, label, footer, children }: { lang: "ru" | "kk"; title: string; label: string; footer?: ReactNode; children: ReactNode }) {
  const t = text[lang];
  const id = useId();
  const ref = useRef<HTMLDialogElement>(null);
  const [opened, setOpened] = useState(false);

  // Кнопка «Назад» на телефоне закрывает окно, а не страницу.
  useEffect(() => {
    const onPop = () => ref.current?.open && ref.current.close();
    window.addEventListener("popstate", onPop);
    return () => {
      window.removeEventListener("popstate", onPop);
      document.documentElement.style.overflow = "";
    };
  }, []);

  function open() {
    const d = ref.current;
    if (!d || d.open) return;
    setOpened(true);
    d.showModal();
    d.scrollTop = 0;
    document.documentElement.style.overflow = "hidden";
    window.history.pushState({ ...window.history.state, popup: true }, "");
  }

  function onClose() {
    document.documentElement.style.overflow = "";
    setOpened(false);
    if (window.history.state?.popup) window.history.back();
  }

  const close = () => ref.current?.close();

  return (
    <>
      <button type="button" aria-haspopup="dialog" className="kitp-more" onClick={open}>
        {label}
      </button>
      <dialog ref={ref} aria-labelledby={id} className="kitp-pop" onClose={onClose} onClick={(e) => e.target === e.currentTarget && close()}>
        <div className="kitp-pop__head">
          <h2 id={id} className="kitp-h3">{title}</h2>
          <button type="button" onClick={close} aria-label={t.close} className="kitp-pop__x">×</button>
        </div>
        <div className="kitp-pop__body">
          {opened ? children : null}
          {opened ? footer : null}
          <button type="button" onClick={close} className="kitp-pop__back">{t.back}</button>
        </div>
      </dialog>
    </>
  );
}
