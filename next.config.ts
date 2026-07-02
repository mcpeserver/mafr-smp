import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true, // Useful for static exports to Vercel/GitHub pages
  },
};

export default nextConfig;
