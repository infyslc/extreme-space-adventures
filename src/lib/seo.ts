import type { Metadata } from "next";

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | ofto space`, description, url: path, type: "website" },
    twitter: { title: `${title} | ofto space`, description, card: "summary_large_image" },
  };
}
