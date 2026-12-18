import type { MetadataRoute } from "next";
import { PROJECTS } from "@/data/projects";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://rahulkumar.is-a.dev";
  const editionDate = "2026-12-01";

  const latestProjectDate = PROJECTS.reduce((latest, project) => {
    const candidate = project.lastUpdated ?? editionDate;
    return candidate > latest ? candidate : latest;
  }, editionDate);

  const projectRoutes = PROJECTS.map((project) => ({
    url: `${baseUrl}/work/${project.slug}/`,
    lastModified: new Date(project.lastUpdated ?? editionDate),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    {
      url: `${baseUrl}/`,
      lastModified: new Date(latestProjectDate),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...projectRoutes,
  ];
}
