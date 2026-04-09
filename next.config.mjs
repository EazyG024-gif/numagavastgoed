/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'numagavastgoed.nl',
      },
      {
        protocol: 'https',
        hostname: 'www.numagavastgoed.nl',
      },
    ],
  },
}

export default nextConfig
