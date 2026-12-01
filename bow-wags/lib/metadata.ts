import type { Metadata } from "next";
import { SITE_URL } from "./site-data";
import { fitTitle } from "./fit-title";

const OG_IMAGE = "/images/og-image.jpg";

// Builds complete, page-unique metadata (title/description/canonical plus
// matching OpenGraph + Twitter Card tags) so every page gets its own
// correct og:url instead of silently inheriting the homepage's.
export function pageMetadata({
  title,
  description,
  path,
  titleTemplate,
}: {
  title: string;
  description: string;
  path: string;
  // Set false to use the exact title as-is (bypassing the root layout's
  // "%s | Bow Wags" template) — used for the homepage only.
  titleTemplate?: false;
}): Metadata {
  const url = `${SITE_URL}${path}`;
  // The title as it will be shown, fitted to about 60 characters.
  const fullTitle = fitTitle(titleTemplate === false ? title.replace(/ \| Bow Wags$/, "") : title, ["Bow Wags"]);

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "Bow Wags",
      title: fullTitle,
      description,
      url,
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Bow Wags" }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
  };
}
