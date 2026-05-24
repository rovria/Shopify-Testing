import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        // Shopify's image CDN — all product images come from here
        protocol: 'https',
        hostname: 'cdn.shopify.com',
        pathname: '/s/files/**',  // matches all Shopify-hosted files
      },
    ],
  },

  // Enable React strict mode — catches subtle bugs during development
  // Double-invokes renders to expose side effects. No perf impact in production.
  reactStrictMode: true,
}

export default nextConfig