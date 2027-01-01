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
  // Подарок к книге: доступ к SAPNUM. false убирает блок с /book и /kz/book целиком.
  sapnumGift: true,
  // Предзаказ (Магжан, 01.01.2027): первый тираж ещё печатается. Когда книги начнут отправляться сразу,
  // уберите слово «предзаказ» здесь и в components/tetrad/texts.ts.
  shipFrom: "2027-02-01",
  preorder: { ru: "Предзаказ, отправка с 1 февраля", kk: "Алдын ала тапсырыс, жөнелту 1 ақпаннан" },
};

// Заметная заглушка для фактов, которых пока нет. Все такие места ищите по этому слову.
export const TBD = "[УТОЧНИТЬ]";

// Неразрывные пробелы, чтобы «9 900 ₸» не переносилось на две строки.
const NBSP = " ";
export const money = (n: number) => `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, NBSP)}${NBSP}₸`;

export const bookOrderText = "Здравствуйте! Расскажите, пожалуйста, про книгу «Тетрадь в клетку»: о чём она и как оформить предзаказ с отправкой с 1 февраля?";
export const bookWaUrl = (text: string) => `https://wa.me/${bookOffer.whatsapp}?text=${encodeURIComponent(text)}`;
export const bookWhatsappUrl = `https://wa.me/${bookOffer.whatsapp}?text=${encodeURIComponent(bookOrderText)}`;

// Факты из жизни основателя для блока «Кто за этим стоит» на /book и /kz/book.
// Только то, что подтвердил Магжан. Пока список пуст, место под факты не показывается.
export const founderFacts: { ru: string; kk: string }[] = [];
