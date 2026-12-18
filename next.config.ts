import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/case-bytes/:path*",
        destination: "/case-bites/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
