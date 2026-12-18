import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'media.domlenta.ru',
        port: '',
        pathname: '/cms/banners/**',
      }
    ]
  }
};

export default nextConfig;
