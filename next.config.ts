import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.pexels.com', // Add your domain here
        pathname: '/**', // This allows all images from this domain
      },
    ],
  },
};

export default nextConfig;
