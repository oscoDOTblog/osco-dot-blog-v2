/** @type {import('next').NextConfig} */
// Static export for S3 + CloudFront hosting. API routes were removed; dance
// notes render from a build-time snapshot at public/dance-notes.json.
const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
}

module.exports = nextConfig
