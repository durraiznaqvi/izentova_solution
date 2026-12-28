import type { Metadata } from "next";

const suffix = " | Izentova Solutions";

/** Per-page metadata with its own canonical URL and social title. A title containing "|" is used as written. */
export function pageMetadata(title: string, description: string, path: string): Metadata {
  const full = title.includes("|") ? title : `${title}${suffix}`;
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: full,
      description,
      url: path,
      siteName: "Izentova Solutions",
      type: "website",
      locale: "en_US",
      images: ["/opengraph-image"],
    },
    twitter: { card: "summary_large_image", title: full, description, images: ["/opengraph-image"] },
  };
}
