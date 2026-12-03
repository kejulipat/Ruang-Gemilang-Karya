import { portfolioProjects } from "@/data/portfolio";

const BASE_URL = "https://ruang2k.vercel.app";

/**
 * Dynamic XML Sitemap for PT Ruang Gemilang Kreatif.
 * @returns {import("next").MetadataRoute.Sitemap}
 */
export default function sitemap() {
  const lastModified = new Date();

  const staticRoutes = [
    {
      url: `${BASE_URL}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/portofolio`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/edukasi`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.85,
    },
  ];

  const portfolioRoutes = portfolioProjects.map((project) => ({
    url: `${BASE_URL}/portofolio/${project.id}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...portfolioRoutes];
}
