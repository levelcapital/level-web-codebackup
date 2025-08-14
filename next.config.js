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
          source: '/civic',
          destination: '/Web-to-Lead/civic/index.html',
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
          source: '/summit-referral',
          destination: '/Web-to-Lead/summit-referral/index.html',
        },
        // {
        //   source: '/wade',
        //   destination: '/Web-to-Lead/wade/index.html',
        // },
        // {
        //   source: '/referral-program',
        //   destination: '/index.js',
        // }

        // Added the below code by Ashwani for LT-21148_LT-21156 tickets. 
        {
          source: '/robots.txt',
          destination: '/SEO Implementation/robots/robots.txt',
        },
        {
          source: '/sitemap.xml',
          destination: '/SEO Implementation/sitemap/sitemap.xml',
        },
        {
          source: '/sitemap.html',
          destination: '/SEO Implementation/sitemap/sitemap.html',
        },
      ]
    },
  }

module.exports = nextConfig