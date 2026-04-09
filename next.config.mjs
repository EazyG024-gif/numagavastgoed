/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  // GitHub Pages serveert de site op /numagavastgoed (= de reponaam)
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
  images: {
    unoptimized: true, // vereist voor statische export
  },
}

export default nextConfig
