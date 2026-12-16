// Учёт участников идёт только на Mac владельца: переменная PROMO_LOCAL=1 задаётся запускающим файлом.
// На хостинге (Vercel) эти разделы выключены, чтобы данные покупателей не уходили за границу.
export const isLocalAdmin = () => process.env.PROMO_LOCAL === "1" && !process.env.VERCEL;
