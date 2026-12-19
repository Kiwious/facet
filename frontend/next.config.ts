import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      { source: "/graphql", destination: "http://localhost:8080/graphql" },
    ];
  },
  images: {
    // Publisher logos: hosts used in backend/src/shared/constants/rss.constants.ts
    remotePatterns: [new URL("https://play-lh.googleusercontent.com/**")],
  },
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
