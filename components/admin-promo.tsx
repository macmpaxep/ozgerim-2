"use client";

import { useActionState, useState } from "react";
import { adminAction, type Result } from "@/app/admin/promo/actions";

export type Overview = {
  paid_books: number;
  registry_made_at: string | null;
  registry_count: number;
  participants: { id: number; name: string; phone: string; city: string; code: string; numbers: number[]; friends: number }[];
  orders: { id: number; name: string; phone: string; qty: number; status: "pending" | "paid" | "refunded"; capi_sent: boolean; ref_code: string | null; created_at: string }[];
};

const statusText = { pending: "ждёт оплаты", paid: "оплачен", refunded: "отменён" };

function Notice({ r }: { r: Result }) {
  if (r.error) return <p className="admin__notice field-form__error" role="alert">{r.error}</p>;
  if (!r.ok) return null;
  const message = `Спасибо за покупку! Ваши ID участника: ${r.numbers?.join(", ")}. Ваш промокод: ${r.code}. Ссылка для друзей: https://ozgerim.com/?ref=${r.code}`;
  return (
    <div className="admin__notice" role="status">
      <p>Готово.{r.numbers?.length ? ` ID участника: ${r.numbers.join(", ")}. Промокод: ${r.code}.` : ""}</p>
      {r.meta ? <p className="small">{r.meta}</p> : null}
      {r.numbers?.length ? (
        <p>
          <a href={`https://wa.me/${r.phone}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer">
            Открыть чат с покупателем и этим сообщением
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

      <p className="body">Оплачено комплектов: {data.paid_books}.</p>

      <section className="cab__card">
        <h2 className="h3">Новый заказ</h2>
        <form action={action} className="field-form">
          <input type="hidden" name="action" value="add" />
          <label>Имя<input name="name" required /></label>
          <label>Телефон<input name="phone" type="tel" required /></label>
          <label>Город<input name="city" /></label>
          <label>Количество комплектов<input name="qty" type="number" min={1} max={100} defaultValue={1} required /></label>
          <label>Промокод друга (если есть)<input name="ref" maxLength={6} /></label>
          <label className="field-form__check"><input name="paid" type="checkbox" /> Оплата уже подтверждена</label>
          <button type="submit" className="pill" disabled={pending}>Добавить</button>
        </form>
      </section>

      <section className="cab__card">
        <h2 className="h3">Реестр для розыгрыша</h2>
        <p className="small">
          {data.registry_made_at
            ? `Сформирован ${new Date(data.registry_made_at).toLocaleString("ru-RU", { timeZone: "Asia/Almaty" })}, ID в реестре: ${data.registry_count}. Чтобы опубликовать на сайте, скачайте CSV и передайте разработчику.`
            : "Ещё не формировался."}
        </p>
        <div className="admin__row">
          {button("registry", "Сформировать реестр для розыгрыша")}
          <a className="pill" href="/admin/promo/export?type=registry">Реестр CSV</a>
          <a className="pill" href="/admin/promo/export?type=ranking">Рейтинг приглашений</a>
          <a className="pill" href="/admin/promo/export?type=participants">Участники CSV</a>
        </div>
      </section>

      <input className="admin__search" placeholder="Поиск по имени или телефону" value={q} onChange={(e) => setQ(e.target.value)} />

      <section>
        <h2 className="h3">Заказы ({data.orders.length})</h2>
        <ul className="admin__list">
          {data.orders.filter(match).map((o) => (
            <li key={o.id}>
              <p><b>#{o.id} {o.name}</b> · +{o.phone} · комплектов: {o.qty} · {statusText[o.status]}{o.ref_code ? ` · по коду ${o.ref_code}` : ""}</p>
              <div className="admin__row">
                {o.status === "pending" ? button("confirm", "Подтвердить оплату", { id: o.id }) : null}
                {o.status === "paid" && !o.capi_sent ? button("capi", "Отправить покупку в Meta", { id: o.id }) : null}
                {o.status !== "refunded"
                  ? button("refund", o.status === "paid" ? "Возврат" : "Отменить", { id: o.id }, `Отменить заказ #${o.id}? Его ID аннулируются.`)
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
              <p className="small">ID участника: {p.numbers.join(", ") || "нет"}</p>
            </li>
          ))}
        </ul>
      </section>

    </>
  );
}
