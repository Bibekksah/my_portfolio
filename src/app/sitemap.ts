import type { MetadataRoute } from "next";
import { journal, journalPage } from "@/data/journal";
import { featuredProjectPage, projectCases, projectPage } from "@/data/projects";
import { pages } from "@/lib/seo";
import { siteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [...Object.values(pages), featuredProjectPage, ...projectCases.map(projectPage)];

  return [
    ...staticPages.map(({ path }) => ({ url: siteUrl(path) })),
    ...journal.map((entry) => ({
      url: siteUrl(journalPage(entry).path),
      lastModified: entry.modified ?? entry.published,
    })),
  ];
}
