import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  output: 'standalone',
  enablePrerenderSourceMaps: false,
  experimental: {
    cpus: 2,
  },
}

export default nextConfig
