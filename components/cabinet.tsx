"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { login } from "@/app/promo/cabinet/actions";

export function LoginForm() {
  const [state, action, pending] = useActionState(login, {});
  return (
    <form action={action} className="cab__card field-form">
      <label>
        Номер телефона
        <input name="phone" type="tel" autoComplete="tel" placeholder="+7 700 000 00 00" required />
      </label>
      <label>
        Код входа (6 цифр)
        <input name="code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} required />
      </label>
      {state.error ? <p className="field-form__error" role="alert">{state.error}</p> : null}
      <button type="submit" className="pill" disabled={pending}>{pending ? "Проверяем…" : "Войти"}</button>
      <p className="small">
        Код присылает менеджер в WhatsApp после подтверждения оплаты.{" "}
        <a href="https://wa.me/77753928056" target="_blank" rel="noopener noreferrer">Не получили или забыли?</a>
      </p>
    </form>
  );
}

// Картинка 1080×1920 для сторис.
function drawStory(code: string, counter: string, font: string): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = 1080;
  c.height = 1920;
  const g = c.getContext("2d")!;
  g.fillStyle = "#173545";
  g.fillRect(0, 0, 1080, 1920);
  g.textBaseline = "top";

  const write = (text: string, y: number, size: number, color: string, weight = 400) => {
    g.font = `${weight} ${size}px ${font}`;
    g.fillStyle = color;
    let line = "";
    for (const word of text.split(" ")) {
      const next = line ? `${line} ${word}` : word;
      if (g.measureText(next).width > 900 && line) {
        g.fillText(line, 90, y);
        y += size * 1.15;
        line = word;
      } else line = next;
    }
    g.fillText(line, 90, y);
    return y + size * 1.15;
  };

  write("özgerim", 160, 64, "#fff", 500);
  write("Я участвую в розыгрыше квартиры от ÖZGERIM", 420, 96, "#fff");
  write("Мой код", 1000, 48, "rgba(255,255,255,0.75)");
  write(code, 1070, 190, "#ee8a5e", 500);
  write(counter.replace(/ /g, " "), 1420, 52, "#fff");
  write("ozgerim.com/promo", 1700, 44, "rgba(255,255,255,0.75)");
  return c;
}

export function ShareTools({ code, link, counter }: { code: string; link: string; counter: string }) {
  const [copied, setCopied] = useState(false);
  const file = useRef<File | null>(null);
  const [ready, setReady] = useState(false);

  // картинку готовим заранее: тогда «Поделиться» срабатывает с одного нажатия и на iPhone
  useEffect(() => {
    let alive = true;
    document.fonts.ready.then(() => {
      drawStory(code, counter, getComputedStyle(document.body).fontFamily).toBlob((blob) => {
        if (!blob || !alive) return;
        file.current = new File([blob], `ozgerim-${code}.png`, { type: "image/png" });
        setReady(true);
      }, "image/png");
    });
    return () => {
      alive = false;
    };
  }, [code, counter]);

  async function share() {
    const f = file.current;
    if (!f) return;
    if (navigator.canShare?.({ files: [f] })) {
      try {
        await navigator.share({ files: [f] });
        return;
      } catch (e) {
        if ((e as Error).name === "AbortError") return;
      }
    }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(f);
    a.download = f.name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  return (
    <div className="cab__share">
      <p className="cab__link">{link.replace("https://", "")}</p>
      <button
        type="button"
        className="pill"
        onClick={async () => {
          await navigator.clipboard.writeText(link);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        }}
      >
        {copied ? "Скопировано" : "Скопировать"}
      </button>
      <button type="button" className="pill" onClick={share} disabled={!ready}>
        Поделиться в сторис
      </button>
    </div>
  );
}
