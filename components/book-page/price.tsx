import { bookOffer, money } from "@/config/book";

// Цена книги. Задаётся в config/book.ts.
export function BookPrice({ align = "start" }: { align?: "start" | "center" }) {
  return (
    <div className={`bk-price${align === "center" ? " bk-price--center" : ""}`}>
      <div className="bk-price__row">
        <span className="bk-price__now">{money(bookOffer.price)}</span>
      </div>
    </div>
  );
}
