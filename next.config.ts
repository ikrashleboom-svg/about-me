import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  experimental: {
    // The root layout lives under app/[lang], so unmatched URLs need
    // app/global-not-found.tsx to get a styled 404 page.
    globalNotFound: true,
  },
};

export default nextConfig;
