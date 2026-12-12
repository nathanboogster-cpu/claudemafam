import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // The home-page clip and its poster never change under the same file name.
  async headers() {
    return [
      {
        source: "/videos/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
