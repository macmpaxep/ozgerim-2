"use client";

import { useActionState, useState } from "react";
import { adminAction, adminLogin, adminLogout, type Result } from "@/app/admin/promo/actions";

export type Overview = {
  sold: number;
  paid_books: number;
  registry_made_at: string | null;
  registry_public: boolean;
  registry_count: number;
  participants: { id: number; name: string; phone: string; city: string; code: string; numbers: number[]; friends: number }[];
  orders: { id: number; name: string; phone: string; qty: number; status: "pending" | "paid" | "refunded"; ref_code: string | null; created_at: string }[];
};

const statusText = { pending: "ждёт оплаты", paid: "оплачен", refunded: "отменён" };

export function AdminLogin() {
  const [state, action, pending] = useActionState(adminLogin, {} as Result);
  return (
    <form action={action} className="cab__card field-form">
      <label>
        Пароль
        <input name="password" type="password" autoComplete="current-password" required />
      </label>
      {state.error ? <p className="field-form__error" role="alert">{state.error}</p> : null}
      <button type="submit" className="pill" disabled={pending}>Войти</button>
    </form>
  );
}

function Notice({ r }: { r: Result }) {
  if (r.error) return <p className="admin__notice field-form__error" role="alert">{r.error}</p>;
  if (!r.ok) return null;
  const site = "https://ozgerim.com/promo/cabinet";
  return (
    <div className="admin__notice" role="status">
      <p>Готово.{r.numbers?.length ? ` Номера участника: ${r.numbers.join(", ")}.` : ""}</p>
      {r.login_code ? (
        <p>
          Код входа для +{r.phone}: <b>{r.login_code}</b> (показывается один раз).{" "}
          <a
            href={`https://wa.me/${r.phone}?text=${encodeURIComponent(`Ваш код входа в кабинет участника: ${r.login_code}. ${site}`)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Открыть чат с этим сообщением
          </a>
        </p>
      ) : null}
    </div>
  );
}

export function AdminPanel({ data }: { data: Overview }) {
  const [result, action, pending] = useActionState(adminAction, {} as Result);
  const [q, setQ] = useState("");
  const match = (x: { name: string; phone: string }) => `${x.name} ${x.phone}`.toLowerCase().includes(q.trim().toLowerCase());

  const button = (name: string, label: string, fields: Record<string, string | number> = {}, confirmText?: string) => (
    <form
      action={action}
      onSubmit={(e) => {
        if (confirmText && !confirm(confirmText)) e.preventDefault();
      }}
    >
      <input type="hidden" name="action" value={name} />
      {Object.entries(fields).map(([k, v]) => (
        <input key={k} type="hidden" name={k} value={v} />
      ))}
      <button type="submit" className="pill" disabled={pending}>{label}</button>
    </form>
  );

  return (
    <>
      <Notice r={result} />

      <section className="cab__card">
        <h2 className="h3">Счётчик на сайте</h2>
        <form action={action} className="admin__row">
          <input type="hidden" name="action" value="sold" />
          <input name="sold" type="number" min={0} defaultValue={data.sold} key={data.sold} aria-label="Продано книг" />
          <button type="submit" className="pill" disabled={pending}>Сохранить</button>
        </form>
        <p className="small">Оплачено заказов на {data.paid_books} книг (по этой базе).</p>
      </section>

      <section className="cab__card">
        <h2 className="h3">Новый заказ</h2>
        <form action={action} className="field-form">
          <input type="hidden" name="action" value="add" />
          <label>Имя<input name="name" required /></label>
          <label>Телефон<input name="phone" type="tel" required /></label>
          <label>Город<input name="city" /></label>
          <label>Количество книг<input name="qty" type="number" min={1} max={100} defaultValue={1} required /></label>
          <label>Промокод друга (если есть)<input name="ref" maxLength={6} /></label>
          <label className="field-form__check"><input name="paid" type="checkbox" /> Оплата уже подтверждена</label>
          <button type="submit" className="pill" disabled={pending}>Добавить</button>
        </form>
      </section>

      <section className="cab__card">
        <h2 className="h3">Реестр для розыгрыша</h2>
        <p className="small">
          {data.registry_made_at
            ? `Сформирован ${new Date(data.registry_made_at).toLocaleString("ru-RU", { timeZone: "Asia/Almaty" })}, номеров: ${data.registry_count}. ${data.registry_public ? "Опубликован на сайте." : "На сайте не опубликован."}`
            : "Ещё не формировался."}
        </p>
        <div className="admin__row">
          {button("registry", "Сформировать реестр для розыгрыша", {}, "Сформировать новый реестр? Старый заменится и снимется с публикации.")}
          {data.registry_made_at
            ? data.registry_public
              ? button("publish", "Снять с публикации", { public: "0" })
              : button("publish", "Опубликовать на сайте", { public: "1" }, "Реестр увидят все посетители сайта. Опубликовать?")
            : null}
          <a className="pill" href="/admin/promo/export?type=registry">Реестр CSV</a>
          <a className="pill" href="/admin/promo/export?type=participants">Участники CSV</a>
        </div>
      </section>

      <input className="admin__search" placeholder="Поиск по имени или телефону" value={q} onChange={(e) => setQ(e.target.value)} />

      <section>
        <h2 className="h3">Заказы ({data.orders.length})</h2>
        <ul className="admin__list">
          {data.orders.filter(match).map((o) => (
            <li key={o.id}>
              <p><b>#{o.id} {o.name}</b> · +{o.phone} · книг: {o.qty} · {statusText[o.status]}{o.ref_code ? ` · по коду ${o.ref_code}` : ""}</p>
              <div className="admin__row">
                {o.status === "pending" ? button("confirm", "Подтвердить оплату", { id: o.id }) : null}
                {o.status !== "refunded"
                  ? button("refund", o.status === "paid" ? "Возврат" : "Отменить", { id: o.id }, `Отменить заказ #${o.id}? Его номера аннулируются.`)
                  : null}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="h3">Участники ({data.participants.length})</h2>
        <ul className="admin__list">
          {data.participants.filter(match).map((p) => (
            <li key={p.id}>
              <p><b>{p.name}</b> · +{p.phone}{p.city ? ` · ${p.city}` : ""} · код {p.code} · друзей: {p.friends}</p>
              <p className="small">Номера: {p.numbers.join(", ") || "нет"}</p>
              <div className="admin__row">{button("code", "Новый код входа", { id: p.id })}</div>
            </li>
          ))}
        </ul>
      </section>

      <form action={adminLogout}>
        <button type="submit" className="pill">Выйти</button>
      </form>
    </>
  );
}
