import type { NextConfig } from "next";
import { SITE_URL, VERCEL_HOST } from "./src/lib/site";

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.shopify.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        // Move visitors and search engines off the Vercel hostname. API routes
        // are left alone: Shopify webhooks don't follow redirects.
        source: "/:path((?!api/).*)",
        has: [{ type: "host", value: VERCEL_HOST }],
        destination: `${SITE_URL}/:path`,
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
