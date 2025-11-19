import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "finbridge.uz",
      },
      {
        protocol: "https",
        hostname: "cdnlogo.com",
      },
    ],
  },
};

export default nextConfig;
