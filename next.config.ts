import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async redirects() {
    return [
      // Old US city location pages → NYC locations index
      { source: "/locations/los-angeles", destination: "/locations", permanent: true },
      { source: "/locations/chicago", destination: "/locations", permanent: true },
      { source: "/locations/houston", destination: "/locations", permanent: true },
      { source: "/locations/phoenix", destination: "/locations", permanent: true },
      { source: "/locations/philadelphia", destination: "/locations", permanent: true },
      { source: "/locations/dallas", destination: "/locations", permanent: true },
      { source: "/locations/miami", destination: "/locations", permanent: true },
      // Old blog slugs → new NYC slugs
      { source: "/blog/emergency-plumber-cost-usa", destination: "/blog/emergency-plumber-cost-nyc", permanent: true },
      { source: "/blog/tank-vs-tankless-water-heater-usa", destination: "/blog/tank-vs-tankless-water-heater-nyc", permanent: true },
      { source: "/blog/how-to-choose-plumber-usa", destination: "/blog/how-to-choose-plumber-nyc", permanent: true },
      { source: "/blog/landlord-plumbing-responsibilities-usa", destination: "/blog/landlord-plumbing-responsibilities-nyc", permanent: true },
      { source: "/blog/toilet-wont-flush-fixes-usa", destination: "/blog/toilet-wont-flush-fixes-nyc", permanent: true },
      { source: "/blog/low-water-pressure-causes-usa", destination: "/blog/low-water-pressure-causes-nyc", permanent: true },
      { source: "/blog/frozen-pipes-prevention-winter-usa", destination: "/blog/frozen-pipes-prevention-winter-nyc", permanent: true },
      { source: "/blog/water-leak-ceiling-signs-usa", destination: "/blog/water-leak-ceiling-signs-nyc", permanent: true },
      { source: "/blog/slab-leak-signs-usa", destination: "/blog/old-building-pipe-problems-nyc", permanent: true },
      { source: "/blog/bathroom-remodel-cost-usa", destination: "/blog/bathroom-remodel-cost-nyc", permanent: true },
    ];
  },
};

export default nextConfig;
