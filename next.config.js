/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    async rewrites() {
      return [
        {
          source: '/adair',
          destination: '/Web-to-Lead/adair/index.html',
        },
        {
          source: '/civic-dev',
          destination: '/Web-to-Lead/civic-dev/index.html',
        },
        {
          source: '/homeownersfg',
          destination: '/Web-to-Lead/homeownersfg/index.html',
        },       
        {
          source: '/homepoint',
          destination: '/Web-to-Lead/homepoint/index.html',
        },
        {
          source: '/movementmortgage',
          destination: '/Web-to-Lead/movementmortgage/index.html',
        },
        {
          source: '/summit-referral-dev',
          destination: '/Web-to-Lead/summit-referral-dev/index.html',
        },
        {
          source: '/wade',
          destination: '/Web-to-Lead/wade/index.html',
        },
      ]
    },
  }

module.exports = nextConfig