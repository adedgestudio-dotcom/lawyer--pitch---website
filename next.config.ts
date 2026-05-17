import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "legalprime.in",
        pathname: "/wp-content/uploads/**",
      },
    ],
  },
};

export default nextConfig;
