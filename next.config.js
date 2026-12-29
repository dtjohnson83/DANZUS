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
