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
      ];
        
    },
    // Added the below redirects() method by Ashwani for LT-22119 ticket.
    async redirects() {
    return [
      {
          source: "/builder-short-form",
          destination: "https://levelcapital.com/contact",
          permanent: true
      },
      {
          source: "/portfolio_category/executive",
          destination: "https://levelcapital.com/your-team",
          permanent: true
      },
      {
          source: "/portfolio_category/executive/page/2",
          destination: "https://levelcapital.com/your-team",
          permanent: true
      },
      {
          source: "/portfolio_category/sales",
          destination: "https://levelcapital.com/your-team",
          permanent: true
      },
      {
          source: "/portfolio-posts/dylan-pruitt-wholesale-portfolio-manager",
          destination: "https://levelcapital.com",
          permanent: true
      },
      {
          source: "/portfolio-posts/ernie-gehre-partner",
          destination: "https://levelcapital.com",
          permanent: true
      },
      {
          source: "/portfolio-posts/hillary-bal-servicing-specialist",
          destination: "https://levelcapital.com",
          permanent: true
      },
      {
          source: "/portfolio-posts/jeff-coop-general-counsel",
          destination: "https://levelcapital.com",
          permanent: true
      },
      {
          source: "/portfolio-posts/ryan-leopold-loan-officer-portfolio-manager",
          destination: "https://levelcapital.com",
          permanent: true
      },
      {
          source: "/portfolio-posts/sarah-leipper-corporate-controller",
          destination: "https://levelcapital.com",
          permanent: true
      },
      {
          source: "/portfolio-posts/shaina-harper-construction-load-processor",
          destination: "https://levelcapital.com",
          permanent: true
      },
      {
          source: "/portfolio-posts/victoria-noble-construction-loan-closer",
          destination: "https://levelcapital.com",
          permanent: true
      },
      {
          source: "/thank-you",
          destination: "https://levelcapital.com",
          permanent: true
      },
      {
          source: "/wade",
          destination: "https://levelcapital.com",
          permanent: true
      }
    ];
  },
  }

module.exports = nextConfig