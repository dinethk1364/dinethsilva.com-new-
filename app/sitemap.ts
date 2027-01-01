import type { MetadataRoute } from "next";
import projectsData from "./data/projects.json";
import articlesData from "./data/articles.json";

export const dynamic = "force-static";

const BASE_URL = "https://dinethsilva.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${BASE_URL}/projects/`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/articles/`, changeFrequency: "weekly", priority: 0.8 },
  ];

  const projectRoutes: MetadataRoute.Sitemap = projectsData.map((p) => ({
    url: `${BASE_URL}/projects/${p.id}/`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const articleRoutes: MetadataRoute.Sitemap = articlesData.map((a) => ({
    url: `${BASE_URL}/articles/${a.id}/`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...projectRoutes, ...articleRoutes];
}
