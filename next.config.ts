import type { NextConfig } from "next";
import { ALIAS_HOSTS, CANONICAL_ORIGIN, LEGACY_REDIRECTS } from "./src/lib/redirects";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 480, 640, 768, 1024, 1280, 1536, 1920, 2560],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  async redirects() {
    const hostRules = ALIAS_HOSTS.flatMap((host) => [
      ...LEGACY_REDIRECTS.map(([from, to]) => ({
        source: from,
        has: [{ type: "host" as const, value: host }],
        destination: `${CANONICAL_ORIGIN}${to}`,
        statusCode: 301,
      })),
      {
        source: "/:path*",
        has: [{ type: "host" as const, value: host }],
        destination: `${CANONICAL_ORIGIN}/:path*`,
        statusCode: 301,
      },
    ]);
    const pathRules = LEGACY_REDIRECTS.map(([from, to]) => ({
      source: from,
      destination: to,
      statusCode: 301,
    }));
    return [...hostRules, ...pathRules];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
