import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    // Allow remote images from Unsplash, PokeAPI sprites and WixMP
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'raw.githubusercontent.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
