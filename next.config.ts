import type { NextConfig } from "next";

const renamedBooks = [
  ["main-principle-of-nomads", "find-your-mission"],
  ["flexible-thinking-ai", "quantum-thinking-ai"],
];

const nextConfig: NextConfig = {
  async redirects() {
    // Правил нового конкурса пока нет, поэтому старый адрес ведёт в архив. Появятся правила: уберите oldRules.
    const oldRules = ["", "/kz"].map((prefix) => ({
      source: `${prefix}/promo/rules`,
      destination: `${prefix}/promo/rules/archive`,
      permanent: false,
    }));
    const books = renamedBooks.flatMap(([from, to]) =>
      ["", "/kz"].map((prefix) => ({
        source: `${prefix}/books/${from}`,
        destination: `${prefix}/books/${to}`,
        permanent: true,
      })),
    );
    return [...oldRules, ...books];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
