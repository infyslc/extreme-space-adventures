import type { MetadataRoute } from "next";
import { FLIGHTS } from "@/lib/content";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages: { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }[] = [
    { path: "/", priority: 1, changeFrequency: "monthly" },
    { path: "/flights", priority: 0.9, changeFrequency: "monthly" },
    { path: "/science", priority: 0.8, changeFrequency: "yearly" },
    { path: "/gallery", priority: 0.8, changeFrequency: "monthly" },
    { path: "/videos", priority: 0.7, changeFrequency: "monthly" },
    { path: "/crew", priority: 0.6, changeFrequency: "yearly" },
    { path: "/friends", priority: 0.5, changeFrequency: "yearly" },
    { path: "/about", priority: 0.7, changeFrequency: "yearly" },
    { path: "/contact", priority: 0.6, changeFrequency: "yearly" },
    { path: "/privacy", priority: 0.2, changeFrequency: "yearly" },
  ];
  return [
    ...pages.map((p) => ({ url: absoluteUrl(p.path), lastModified: now, ...p, path: undefined })),
    ...FLIGHTS.map((f) => ({
      url: absoluteUrl(`/flights/${f.slug}`),
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
  ].map(({ url, lastModified, changeFrequency, priority }) => ({ url, lastModified, changeFrequency, priority }));
}
