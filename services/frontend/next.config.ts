import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "colombiacomparte.com",
      },
    ],
  },
};

export default nextConfig;