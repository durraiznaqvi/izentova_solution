import type { Metadata } from "next";

/** Per-page metadata with its own canonical URL and social title. */
export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | Izentova Solutions`,
      description,
      url: path,
      siteName: "Izentova Solutions",
      type: "website",
      locale: "en_US",
      images: ["/opengraph-image"],
    },
  };
}
