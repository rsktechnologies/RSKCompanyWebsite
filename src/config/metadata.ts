import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
}

export function createPageMetadata({
  title,
  description,
  path,
}: PageMetadataOptions): Metadata {
  const url = new URL(path, siteConfig.url);
  const brandedTitle = `${title} | RSK Technologies Group`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title: brandedTitle,
      description,
      url,
    },
    twitter: {
      card: "summary",
      title: brandedTitle,
      description,
    },
  };
}
