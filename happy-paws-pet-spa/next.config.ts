import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // This app lives in a subdirectory of a monorepo that also contains other
  // unrelated client apps, each with its own lockfile. Pin the Turbopack
  // root here so it doesn't guess based on a sibling lockfile.
  turbopack: {
    root: path.join(__dirname),
  },
  // Every URL ends in a slash (/services/, /pricing/, /contact/ ...), the
  // same form Laura's previous WordPress site used, so the pages Google has
  // already indexed keep their exact URLs.
  trailingSlash: true,
  poweredByHeader: false,
  // Client photos are served as responsive AVIF/WebP by next/image.
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // The stylesheet is small, so inline it rather than make the first mobile
  // visit wait on a render-blocking CSS request.
  experimental: {
    inlineCss: true,
  },
  // One canonical host. The bare domain goes to www in a single 301.
  // At launch, once the domain points at Vercel, add the project's
  // "<project>.vercel.app" alias to this list so Google never indexes it as
  // a second copy of the site (see README, "Launch checklist").
  async redirects() {
    return ["happypawsspa.com"].map((host) => ({
      source: "/:path*",
      has: [{ type: "host" as const, value: host }],
      destination: "https://www.happypawsspa.com/:path*",
      statusCode: 301 as const,
    }));
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      // The clips and their posters never change under the same file name.
      {
        source: "/videos/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
