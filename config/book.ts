// Всё, что меняется на странице /book (книга «Тетрадь в клетку»), лежит в этом файле:
// цена, ссылки на оплату и тексты, которых пока нет.
// После правки нужно закоммитить и задеплоить сайт.

export const bookOffer = {
  // Цена, ₸. Одна, без скидки и срока.
  price: 9900,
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

// Неразрывные пробелы, чтобы «9 900 ₸» не переносилось на две строки.
const NBSP = " ";
export const money = (n: number) => `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, NBSP)}${NBSP}₸`;

export const bookOrderText = "Здравствуйте! Расскажите, пожалуйста, про книгу «Тетрадь в клетку»: о чём она и как её получить?";
export const bookWhatsappUrl = `https://wa.me/${bookOffer.whatsapp}?text=${encodeURIComponent(bookOrderText)}`;
