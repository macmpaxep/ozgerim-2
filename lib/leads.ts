// Заявки с /promo уходят владельцу в Telegram. Токен бота и ID чата хранятся только в переменных
// окружения хостинга (TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID). На сайте заявки не сохраняются.
import "server-only";

export const leadsReady = () => Boolean(process.env.TELEGRAM_BOT_TOKEN?.trim() && process.env.TELEGRAM_CHAT_ID?.trim());

// До трёх попыток. true только тогда, когда Telegram подтвердил, что сообщение принято.
export async function sendToTelegram(text: string): Promise<boolean> {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chat = process.env.TELEGRAM_CHAT_ID?.trim();
  if (!token || !chat) return false;
  for (let attempt = 0; attempt < 3; attempt++) {
    if (attempt) await new Promise((r) => setTimeout(r, 600 * attempt));
    try {
      const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: chat, text, link_preview_options: { is_disabled: true } }),
        cache: "no-store",
        signal: AbortSignal.timeout(2500),
      });
      if (res.ok) return true;
      // неверный токен или чат: повторять бесполезно. В лог пишем только код, без данных человека.
      console.error("lead: telegram status", res.status);
      if (res.status !== 429 && res.status < 500) return false;
    } catch {
      console.error("lead: telegram unreachable");
    }
  }
  return false;
}
