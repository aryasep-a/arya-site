import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://aryaseptian.my.id";
  const routes = [
    { url: base, priority: 1 },
    { url: base + "/en", priority: 0.8 },
    { url: base + "/profile", priority: 0.8 },
    { url: base + "/en/profile", priority: 0.8 },
    ...projects.map((project) => ({ url: base + "/work/" + project.slug, priority: project.slug === "kawi" ? 0.9 : 0.7 })),
    ...projects.map((project) => ({ url: base + "/en/work/" + project.slug, priority: 0.6 }))
  ];
  return routes.map((route) => ({
    ...route,
    lastModified: new Date("2026-12-16T00:00:00.000Z"),
    changeFrequency: "monthly"
  }));
}
