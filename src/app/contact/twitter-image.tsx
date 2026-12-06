import {
  createOgImage,
  ogImageContentType,
  ogImageSize,
} from "@/components/metadata/createOgImage";
import { siteConfig } from "@/data/site";

export const alt = siteConfig.contactPage.title;
export const size = ogImageSize;
export const contentType = ogImageContentType;

export default function ContactTwitterImage() {
  return createOgImage(
    siteConfig.contactPage.title,
    siteConfig.contactPage.description
  );
}
