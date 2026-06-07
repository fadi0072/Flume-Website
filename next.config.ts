import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  eslint: {
    ignoreDuringBuilds: true, // ✅ This suppresses all ESLint errors & warnings during build
  },
};

export default nextConfig;
