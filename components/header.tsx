"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { bookValue, tetradValue, track } from "@/lib/pixel";

const links = [
  { href: "/#directions", label: "Направления" },
  { href: "/#founder", label: "Президент" },
  { href: "/#portfolio", label: "Проекты" },
  { href: "/books", label: "Книги" },
  { href: "/promo", label: "Розыгрыш" },
  { href: "/#contact", label: "Контакты" },
];

const linksKk = [
  { href: "/#directions", label: "Бағыттар" },
  { href: "/#founder", label: "Президент" },
  { href: "/#portfolio", label: "Жобалар" },
  { href: "/kz/books", label: "Кітаптар" },
  { href: "/kz/promo", label: "Ұтыс ойыны" },
  { href: "/#contact", label: "Байланыс" },
];

export function Logo() {
  return <span className="logo">özgerim</span>;
}

export function Header({
  action,
  lang = "ru",
  actionClassName = "pill pill--glass",
  actionProduct,
}: {
  action?: { href: string; label: string };
  lang?: "ru" | "kk";
  actionClassName?: string;
  actionProduct?: "tetrad";
}) {
  const kk = lang === "kk";
  const items = kk ? linksKk : links;
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="wrap">
        <div className="site-header__row">
          <Link href="/" aria-label={kk ? "Özgerim Holding — басты бетке" : "Özgerim Holding — на главную"}>
            <Logo />
          </Link>

          {action ? (
            <a
              href={action.href}
              {...(action.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={actionClassName}
              data-tracked="1"
              onClick={() => {
                if (action.href.includes("wa.me")) {
                  if (actionProduct === "tetrad") {
                    track("InitiateCheckout", tetradValue());
                    track("Contact", tetradValue());
                    return;
                  }
                  if (/комплект|топтама/i.test(action.label)) track("InitiateCheckout", bookValue());
                  track("Contact");
                }
              }}
            >
              {action.label}
            </a>
          ) : null}

          {!action && (
            <nav className="nav" aria-label={kk ? "Негізгі мәзір" : "Основное меню"}>
              {items.map((l) => (
                <Link key={l.href} href={l.href}>
                  {l.label}
                </Link>
              ))}
            </nav>
          )}

          {!action && (
            <button
              className="menu-btn"
              onClick={() => setOpen((v) => !v)}
              aria-label={kk ? (open ? "Мәзірді жабу" : "Мәзірді ашу") : open ? "Закрыть меню" : "Открыть меню"}
              aria-expanded={open}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          )}
        </div>

        {open && !action && (
          <nav className="nav-mobile" aria-label={kk ? "Мобильді мәзір" : "Мобильное меню"}>
            {items.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
