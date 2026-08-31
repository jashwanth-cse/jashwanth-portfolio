import path from 'path';
import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  output: 'export', // Required for SSG / Firebase static deployment
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  // Allow access to remote image placeholder.
  images: {
    unoptimized: true, // Required: Static export doesn't support the Next.js image optimization server
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**', // This allows any path under the hostname
      },
    ],
  },
  transpilePackages: ['motion'],
  // Explicitly set the tracing root to suppress the workspace-root warning
  // that causes PowerShell NativeCommandError on Windows + OneDrive.
  outputFileTracingRoot: path.join(__dirname),
  webpack: (config, {dev}) => {
    // HMR is disabled in AI Studio via DISABLE_HMR env var.
    // Do not modify—file watching is disabled to prevent flickering during agent edits.
    if (dev && process.env.DISABLE_HMR === 'true') {
      config.watchOptions = {
        ignored: /.*/,
      };
    }
    return config;
  },
};

export default nextConfig;
