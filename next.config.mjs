import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // Required for Firebase Hosting static export to the 'out' directory
  outputFileTracingRoot: path.join(__dirname), // Explicitly set workspace root to silence warning
  compress: true,
  images: {
    unoptimized: true,
  },
  experimental: {
    optimizePackageImports: [
      'lucide-react',
      'react-icons',
      'motion/react',
      'react-markdown',
    ],
  },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
