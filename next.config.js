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
      { source: '/front-desk', destination: '/us/front-desk', permanent: true },
      { source: '/ai-receptionist', destination: '/us/ai-receptionist', permanent: true },
      { source: '/hvac-answering-service', destination: '/us/hvac-answering-service', permanent: true },
      { source: '/plumber-answering-service', destination: '/us/plumber-answering-service', permanent: true },
      { source: '/small-business-ai-help', destination: '/us/small-business-ai-help', permanent: true },
      { source: '/ai-search', destination: '/us/ai-search', permanent: true },
      { source: '/get-listed-in-chatgpt', destination: '/us/get-listed-in-chatgpt', permanent: true },
      { source: '/ai-visibility-audit', destination: '/us/ai-visibility-audit', permanent: true },
      { source: '/are-you-in-chatgpt', destination: '/us/are-you-in-chatgpt', permanent: true },
      { source: '/google-business-profile-tune-up', destination: '/us/google-business-profile-tune-up', permanent: true },
      { source: '/demo/plumber', destination: '/us/demo/plumber', permanent: true },
      { source: '/demo/hvac', destination: '/us/demo/hvac', permanent: true },
      { source: '/demo/auto', destination: '/us/demo/auto', permanent: true },
      { source: '/demo/salon', destination: '/us/demo/salon', permanent: true },
    ]
  },
}

module.exports = nextConfig
