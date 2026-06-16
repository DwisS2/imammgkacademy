import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: process.env.NEXT_PUBLIC_R2_URL ?? "assets.imammgkacademy.com",
      },
    ],
  },
};

export default nextConfig;
