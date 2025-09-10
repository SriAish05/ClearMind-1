/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: { 
    unoptimized: true 
  },
  reactStrictMode: true,
  // Disable static optimization for Chrome extension compatibility
  trailingSlash: true,
  // Configure asset prefix for extension usage
  assetPrefix: process.env.NODE_ENV === 'production' ? './' : '',
  // Optimize for Chrome extension
  experimental: {
    esmExternals: false
  }
}

export default nextConfig