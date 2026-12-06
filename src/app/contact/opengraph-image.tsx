import {
  createOgImage,
  ogImageContentType,
  ogImageSize,
} from "@/components/metadata/createOgImage";
import { siteConfig } from "@/data/site";

export const alt = siteConfig.contactPage.title;
export const size = ogImageSize;
export const contentType = ogImageContentType;

export default function ContactOpenGraphImage() {
  return createOgImage(
    siteConfig.contactPage.title,
    siteConfig.contactPage.description
  );
}
