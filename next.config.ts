import type { NextConfig } from "next";

const renamedBooks = [
  ["main-principle-of-nomads", "find-your-mission"],
  ["flexible-thinking-ai", "quantum-thinking-ai"],
];

const nextConfig: NextConfig = {
  async redirects() {
    const books = renamedBooks.flatMap(([from, to]) =>
      ["", "/kz"].map((prefix) => ({
        source: `${prefix}/books/${from}`,
        destination: `${prefix}/books/${to}`,
        permanent: true,
      })),
    );
    return [
      ...books,
      { source: "/directions/publishing", destination: "/directions/media", permanent: false },
      { source: "/directions/construction", destination: "/", permanent: false },
    ];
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
