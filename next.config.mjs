/** @type {import('next').NextConfig} */
const nextConfig = {
  // 1. Enable Brotli & Gzip compression for static text/JS/CSS assets
  compress: true,

  // 2. Tree-shake heavy icon and animation packages
  experimental: {
    optimizePackageImports: [
      'lucide-react',
      'react-icons',
      'motion/react',
      'react-markdown',
    ],
  },

  // 3. Enable high-efficiency Next.js AVIF and WebP image pipeline
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 31536000,
  },

  // 4. Production hygiene
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
