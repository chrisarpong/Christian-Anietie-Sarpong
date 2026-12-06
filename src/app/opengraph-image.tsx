import {
  createOgImage,
  ogImageContentType,
  ogImageSize,
} from "@/components/metadata/createOgImage";
import { profile } from "@/data/profile";

export const alt = `${profile.name} portfolio`;
export const size = ogImageSize;
export const contentType = ogImageContentType;

export default function OpenGraphImage() {
  return createOgImage(profile.name, profile.valueProposition);
}
