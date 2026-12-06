import {
  createOgImage,
  ogImageContentType,
  ogImageSize,
} from "@/components/metadata/createOgImage";
import { siteConfig } from "@/data/site";

export const alt = siteConfig.projectsPage.title;
export const size = ogImageSize;
export const contentType = ogImageContentType;

export default function ProjectsOpenGraphImage() {
  return createOgImage(
    siteConfig.projectsPage.title,
    siteConfig.projectsPage.description
  );
}
