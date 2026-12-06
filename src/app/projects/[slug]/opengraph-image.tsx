import {
  createOgImage,
  ogImageContentType,
  ogImageSize,
} from "@/components/metadata/createOgImage";
import { projects } from "@/data/projects";

export const size = ogImageSize;
export const contentType = ogImageContentType;
export const alt = "Project case study";

export default async function ProjectOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return createOgImage(
    project?.title ?? "Project case study",
    project?.summary ?? "Explore project architecture and engineering details."
  );
}
