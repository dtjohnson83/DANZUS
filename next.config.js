/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'ic048emi0kpty2jd.public.blob.vercel-storage.com',
        pathname: '/demos/**',
      },
      {
        protocol: 'https',
        hostname: 'hwidthwh7olawzlg.public.blob.vercel-storage.com',
        pathname: '/demos/**',
      },
      {
        protocol: 'https',
        hostname: 'hwidthwh7olawzlg.public.blob.vercel-storage.com',
        pathname: '/samples/**',
      },
      {
        protocol: 'https',
        hostname: 'hwidthwh7olawzlg.public.blob.vercel-storage.com',
        pathname: '/samples-illustrated/**',
      },
      {
        protocol: 'https',
        hostname: 'hwidthwh7olawzlg.public.blob.vercel-storage.com',
        pathname: '/samples-branded/**',
      },
    ],
  },
  async rewrites() {
    return [
      { source: '/contextkit', destination: '/contextkit/index.html' },
      { source: '/contextkit/', destination: '/contextkit/index.html' },
    ]
  },
  async redirects() {
    return [
      // Legacy path: ContextKit originally lived at /context. The URL was
      // renamed to match the product name for SEO/brand alignment. 301 to
      // preserve any existing backlinks, shares, or indexed URLs.
      { source: '/context', destination: '/contextkit', permanent: true },
      { source: '/context/', destination: '/contextkit', permanent: true },
      { source: '/context/:path*', destination: '/contextkit/:path*', permanent: true },
      { source: '/front-desk', destination: '/', permanent: true },
      { source: '/ai-receptionist', destination: '/', permanent: true },
      { source: '/hvac-answering-service', destination: '/', permanent: true },
      { source: '/plumber-answering-service', destination: '/', permanent: true },
      { source: '/small-business-ai-help', destination: '/', permanent: true },
      { source: '/ai-search', destination: '/', permanent: true },
      { source: '/get-listed-in-chatgpt', destination: '/', permanent: true },
      { source: '/ai-visibility-audit', destination: '/', permanent: true },
      { source: '/are-you-in-chatgpt', destination: '/', permanent: true },
      { source: '/google-business-profile-tune-up', destination: '/', permanent: true },
    ]
  },
}

module.exports = nextConfig
