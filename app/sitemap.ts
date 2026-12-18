import type { MetadataRoute } from "next";
import { directions, company } from "@/lib/data";
import { catalog } from "@/lib/books";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: company.site, changeFrequency: "monthly", priority: 1 },
    { url: `${company.site}/book`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${company.site}/bundle`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${company.site}/books`, changeFrequency: "monthly", priority: 0.9 },
    ...catalog.map((b) => ({
      url: `${company.site}/books/${b.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${company.site}/kz/books`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${company.site}/kz/book`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${company.site}/kz/bundle`, changeFrequency: "monthly", priority: 0.8 },
    ...catalog.map((b) => ({
      url: `${company.site}/kz/books/${b.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${company.site}/promo`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${company.site}/kz/promo`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${company.site}/ess`, changeFrequency: "monthly", priority: 0.9 },
    ...directions.map((d) => ({
      url: `${company.site}/directions/${d.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
