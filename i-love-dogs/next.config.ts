import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // This app lives in a subdirectory of a monorepo that also contains
  // several other unrelated client apps, each with its own lockfile. Pin
  // the Turbopack root here so it doesn't guess based on a sibling lockfile.
  turbopack: {
    root: path.join(__dirname),
  },
  // Every URL on this site ends in a slash (/dog-grooming/, /faq/ ...).
  trailingSlash: true,
  poweredByHeader: false,
  // Client photos are served as responsive AVIF/WebP by next/image.
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // The stylesheet is linked, not inlined (no experimental.inlineCss). Inlining
  // put ~34,600 characters of CSS at the top of every page, pushing the home
  // page's text message opt-in form toward the ~100,000 characters that
  // GoHighLevel's A2P opt-in checker reads. Keep the form well inside that.
  // The client's current Squarespace site has /home indexed. Send it to the
  // home page in one hop with a true 301 (Next's `permanent` would be 308).
  // The Haverford bath post was renamed at the owner's request (the salon
  // doesn't take anxious dogs); its old URL 301s to the new one.
  async redirects() {
    return [
      { source: "/home", destination: "/", statusCode: 301 },
      { source: "/home/", destination: "/", statusCode: 301 },
      { source: "/blog/warm-bath-nervous-dogs-haverford", destination: "/blog/warm-dog-bath-haverford/", statusCode: 301 },
      { source: "/blog/warm-bath-nervous-dogs-haverford/", destination: "/blog/warm-dog-bath-haverford/", statusCode: 301 },
    ];
  },
};

export default nextConfig;
