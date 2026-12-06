import {
  createOgImage,
  ogImageContentType,
  ogImageSize,
} from "@/components/metadata/createOgImage";
import { profile } from "@/data/profile";

export const alt = profile.aboutStory.title;
export const size = ogImageSize;
export const contentType = ogImageContentType;

export default function AboutTwitterImage() {
  return createOgImage(profile.aboutStory.title, profile.aboutStory.lead);
}
