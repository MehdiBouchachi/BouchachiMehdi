import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Published addresses end with a slash. Keep it that way.
  trailingSlash: true,
  poweredByHeader: false,
  images: { formats: ['image/avif', 'image/webp'], deviceSizes: [420, 640, 828, 1080, 1440, 1920, 2400] },
  async redirects() {
    return [
      { source: '/resume', destination: '/resume/Bouchachi-Mohamed-Mehdi-CV.pdf', permanent: false },
      { source: '/work/wild-oasis', destination: '/work/', permanent: true },
    ];
  },
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      ],
    }];
  },
};

export default nextConfig;
