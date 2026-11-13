import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const ROUTES: { path: string; priority: number }[] = [
  { path: "", priority: 1 },
  { path: "/live", priority: 0.9 },
  { path: "/royale", priority: 0.7 },
  { path: "/court", priority: 0.7 },
  { path: "/pricing", priority: 0.8 },
  { path: "/partners", priority: 0.6 },
  { path: "/investors", priority: 0.5 },
  { path: "/terms", priority: 0.2 },
  { path: "/privacy", priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((r) => ({ url: `${site.url}${r.path}`, changeFrequency: "weekly", priority: r.priority }));
}
