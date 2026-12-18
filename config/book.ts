// Всё, что меняется на странице /book (книга «Тетрадь в клетку»), лежит в этом файле:
// цена, старая цена, срок акции, ссылки на оплату и тексты, которых пока нет.
// После правки нужно закоммитить и задеплоить сайт.

export const bookOffer = {
  // Цена по акции и обычная цена, ₸. Процент скидки считается сам.
  price: 6000,
  oldPrice: 15000,
  // Последний момент акции по времени Алматы (UTC+5). После него цена возвращается к обычной, таймер скрывается.
  endsAt: "2026-12-31T23:59:59+05:00",
  // Ссылка на оплату в Kaspi. Пока пусто: кнопка Kaspi скрыта, вместо неё строка «пришлём счёт на ваш номер».
  kaspiPayUrl: "",
  // WhatsApp для заказа, только цифры
  whatsapp: "77753928056",
  // Название товара в событиях Meta Pixel
  pixelName: "Tetrad v kletku",
  pixelId: "tetrad-v-kletku",
};

// Заметная заглушка для фактов, которых пока нет. Все такие места ищите по этому слову.
export const TBD = "[УТОЧНИТЬ]";

export const bookDiscountPercent = Math.round((1 - bookOffer.price / bookOffer.oldPrice) * 100);
export const bookEndsAtMs = Date.parse(bookOffer.endsAt);

// Неразрывные пробелы, чтобы «6 000 ₸» не переносилось на две строки.
const NBSP = " ";
export const money = (n: number) => `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, NBSP)}${NBSP}₸`;

export const bookOrderText = `Здравствуйте! Хочу купить книгу «Тетрадь в клетку» за ${money(bookOffer.price)} (с сайта)`.replaceAll(NBSP, " ");
export const bookWhatsappUrl = `https://wa.me/${bookOffer.whatsapp}?text=${encodeURIComponent(bookOrderText)}`;
