import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { absoluteSiteUrl } from "@/lib/siteUrl";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ["/", "/about", "/projects", "/contact"];

  return [
    ...staticPaths.map((path) => ({ url: absoluteSiteUrl(path).toString() })),
    ...projects.map((project) => ({
      url: absoluteSiteUrl(`/projects/${project.slug}`).toString(),
    })),
  ];
}
