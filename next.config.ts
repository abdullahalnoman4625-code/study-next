import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  // Allow the Z.ai preview iframe (preview-<bot-id>.space-z.ai) and other
  // common dev origins to load /_next/* assets cross-origin.
  // Note: bare "*" is NOT accepted by Next.js — wildcards must target a
  // subdomain pattern like "*.space-z.ai".
  allowedDevOrigins: [
    "*.space-z.ai",
    "*.localhost",
    "localhost",
    "127.0.0.1",
    "0.0.0.0",
  ],
  // Allow CORS for static assets so the preview iframe can fetch chunks
  async headers() {
    return [
      {
        source: "/_next/:path*",
        headers: [
          { key: "Access-Control-Allow-Origin", value: "*" },
          { key: "Access-Control-Allow-Methods", value: "GET, OPTIONS" },
          { key: "Access-Control-Allow-Headers", value: "*" },
        ],
      },
      {
        source: "/:path*",
        headers: [
          { key: "Access-Control-Allow-Origin", value: "*" },
          { key: "Access-Control-Allow-Methods", value: "GET, POST, OPTIONS" },
          { key: "Access-Control-Allow-Headers", value: "*" },
        ],
      },
    ];
  },
};

export default nextConfig;
