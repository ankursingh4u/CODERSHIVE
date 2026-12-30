/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pages and public assets must revalidate on every load, so visitors see
  // each deploy immediately instead of a cached copy. Hashed build assets
  // under /_next/ keep Next's default immutable caching.
  async headers() {
    return [
      {
        source: '/((?!_next/).*)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' }
        ]
      }
    ];
  }
};

export default nextConfig;
