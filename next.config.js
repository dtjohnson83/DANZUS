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
  async redirects() {
    return [
      { source: '/context', destination: '/', permanent: true },
      { source: '/context/', destination: '/', permanent: true },
      { source: '/context/:path*', destination: '/', permanent: true },
      { source: '/contextkit', destination: '/', permanent: true },
      { source: '/contextkit/', destination: '/', permanent: true },
      { source: '/contextkit/:path*', destination: '/', permanent: true },
      { source: '/agent-readiness', destination: '/', permanent: true },
      { source: '/agent-readiness/:path*', destination: '/', permanent: true },
      { source: '/family-agent', destination: '/', permanent: true },
      { source: '/family-agent/:path*', destination: '/', permanent: true },
      { source: '/about', destination: '/#about', permanent: false },
      { source: '/front-desk', destination: '/missed-call-text-back', permanent: true },
      { source: '/ai-receptionist', destination: '/missed-call-text-back', permanent: true },
      { source: '/hvac-answering-service', destination: '/missed-call-text-back', permanent: true },
      { source: '/plumber-answering-service', destination: '/missed-call-text-back', permanent: true },
      { source: '/small-business-ai-help', destination: '/', permanent: true },
      { source: '/ai-search', destination: '/tradie-websites', permanent: true },
      { source: '/get-listed-in-chatgpt', destination: '/tradie-websites', permanent: true },
      { source: '/ai-visibility-audit', destination: '/tradie-websites', permanent: true },
      { source: '/are-you-in-chatgpt', destination: '/tradie-websites', permanent: true },
      { source: '/google-business-profile-tune-up', destination: '/tradie-websites', permanent: true },
    ]
  },
}

module.exports = nextConfig
