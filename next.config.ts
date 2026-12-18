import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  // stop next dev from creating AGENTS.md
  agentRules: false,
  experimental: { agentUpgrade: false },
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
