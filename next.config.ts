import type { NextConfig } from "next";

const renamedBooks = [
  ["main-principle-of-nomads", "find-your-mission"],
  ["flexible-thinking-ai", "quantum-thinking-ai"],
];

const nextConfig: NextConfig = {
  async redirects() {
    return renamedBooks.flatMap(([from, to]) =>
      ["", "/kz"].map((prefix) => ({
        source: `${prefix}/books/${from}`,
        destination: `${prefix}/books/${to}`,
        permanent: true,
      })),
    );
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
