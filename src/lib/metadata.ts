import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { siteOrigin } from "@/lib/siteUrl";

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
}

export function createPageMetadata({
  title,
  description,
  path,
}: PageMetadataInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: siteConfig.siteName,
      title,
      description,
      url: new URL(path, siteOrigin).toString(),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
