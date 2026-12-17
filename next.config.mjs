/** @type {import('next').NextConfig} */
const nextConfig = {
  // Avoid redirect loops when served through the institutional site's proxy.
  skipTrailingSlashRedirect: true,
  basePath: '/portfolio',
  trailingSlash: true,
  typescript: { ignoreBuildErrors: true },
  images: { unoptimized: true },
}

export default nextConfig
