"use client";

import { useEffect, useSyncExternalStore } from "react";
import { isTestMode } from "@/lib/test-mode";

const noop = () => () => {};

// Пометка для владельца сайта. Обычные посетители её не видят.
export function TestModeBadge() {
  const on = useSyncExternalStore(noop, isTestMode, () => false);

  // убираем ?test= из адреса, чтобы ссылку с режимом проверки случайно не переслали покупателю
  useEffect(() => {
    isTestMode();
    const url = new URL(location.href);
    if (!url.searchParams.has("test")) return;
    url.searchParams.delete("test");
    history.replaceState(history.state, "", url);
  }, []);

  if (!on) return null;
  return (
    <div
      role="status"
      style={{
        position: "fixed",
        top: 8,
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 1000,
        display: "flex",
        gap: 10,
        whiteSpace: "nowrap",
        padding: "6px 14px",
        borderRadius: 999,
        background: "#b3261e",
        color: "#fff",
        fontSize: 13,
        lineHeight: "20px",
      }}
    >
      Режим проверки
      <button
        type="button"
        // нужна полная перезагрузка: пиксель подключается только при загрузке страницы
        // eslint-disable-next-line @next/next/no-location-assign-relative-destination
        onClick={() => location.assign(`${location.pathname}?test=0`)}
        style={{ color: "inherit", background: "none", border: 0, padding: 0, font: "inherit", textDecoration: "underline", cursor: "pointer" }}
      >
        выключить
      </button>
    </div>
  );
}
