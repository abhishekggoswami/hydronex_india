import { fileURLToPath } from 'node:url'
import { dirname } from 'node:path'

const projectRoot = dirname(fileURLToPath(import.meta.url))

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Temporarily hide these product families, including all their subpages.
  async redirects() {
    return ["hydraulic-pumps", "hydraulic-motors", "hydraulic-cylinders", "mobile-control-valve"].map((category) => ({
      source: `/products/${category}/:path*`,
      destination: "/products",
      permanent: false,
    }))
  },
  turbopack: {
    root: projectRoot,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
    domains: ['hebbkx1anhila5yf.public.blob.vercel-storage.com'],
  },
}

export default nextConfig
