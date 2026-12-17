/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: '/portfolio',
  trailingSlash: true,
  typescript: { ignoreBuildErrors: true },
  images: { unoptimized: true },
}

export default nextConfig
