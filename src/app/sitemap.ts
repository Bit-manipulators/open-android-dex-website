import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://open-android-dex.vercel.app";
  const lastModified = new Date("2026-11-15");

  const routes = [
    "",
    "/downloads",
    "/documentation",
    "/screenshots",
    "/faq",
    "/changelog",
    "/about",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: route === "" || route === "/downloads" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route === "/downloads" ? 0.9 : 0.8,
  }));
}
