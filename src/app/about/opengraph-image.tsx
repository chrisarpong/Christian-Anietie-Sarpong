import {
  createOgImage,
  ogImageContentType,
  ogImageSize,
} from "@/components/metadata/createOgImage";
import { profile } from "@/data/profile";

export const alt = profile.aboutStory.title;
export const size = ogImageSize;
export const contentType = ogImageContentType;

export default function AboutOpenGraphImage() {
  return createOgImage(profile.aboutStory.title, profile.aboutStory.lead);
}
