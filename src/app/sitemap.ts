import type { MetadataRoute } from "next";
import { PROPERTIES } from "@/lib/data/properties";
import { CITIES } from "@/lib/data/cities";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://infynest.example.com";
  const now = new Date();

  const staticRoutes = [
    "",
    "/properties",
    "/ai-valuation",
    "/investment",
    "/dashboard",
    "/auth/login",
    "/auth/signup",
    "/about",
    "/contact",
    "/careers",
    "/blog",
    "/privacy",
    "/terms",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  const propertyRoutes = PROPERTIES.map((p) => ({
    url: `${base}/properties/${p.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const cityRoutes = CITIES.map((c) => ({
    url: `${base}/properties?city=${encodeURIComponent(c.name)}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...propertyRoutes, ...cityRoutes];
}
