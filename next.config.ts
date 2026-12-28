import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "images.pexels.com",
      },
      {
        protocol: "https",
        hostname: "yunasop.com",
      },
    ],
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
  async redirects() {
    return [
      {
        source: "/collections/beach",
        destination: "/collections/hydrating-glycerin-bars",
        permanent: true,
      },
      {
        source: "/collections/signature",
        destination: "/collections",
        permanent: true,
      },
      {
        source: "/size-guide",
        destination: "/faq?topic=which-soap",
        permanent: true,
      },
      {
        source: "/which-soap",
        destination: "/faq?topic=which-soap",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
