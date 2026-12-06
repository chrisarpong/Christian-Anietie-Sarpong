import {
  createOgImage,
  ogImageContentType,
  ogImageSize,
} from "@/components/metadata/createOgImage";
import { designSystemContent } from "@/data/designSystem";

export const alt = designSystemContent.title;
export const size = ogImageSize;
export const contentType = ogImageContentType;

export default function DesignOpenGraphImage() {
  return createOgImage(
    designSystemContent.title,
    designSystemContent.description
  );
}
