/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    async rewrites() {
      return [
        {
          source: '/homepoint',
          destination: '/homepoint/index.html',
        },
      ]
    },
  }

module.exports = nextConfig