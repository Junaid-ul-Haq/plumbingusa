/** @type {import('next-sitemap').IConfig} */

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.SITE_URL ||
  "https://www.plumbinginusa.com";

const staticPages = [
  { path: "/", priority: 1.0, changefreq: "daily" },
  { path: "/services", priority: 0.9, changefreq: "weekly" },
  { path: "/locations", priority: 0.9, changefreq: "weekly" },
  { path: "/about", priority: 0.8, changefreq: "monthly" },
  { path: "/testimonials", priority: 0.8, changefreq: "weekly" },
  { path: "/blog", priority: 0.8, changefreq: "weekly" },
  { path: "/contact", priority: 0.8, changefreq: "monthly" },
];

const serviceSlugs = [
  "emergency-plumbing",
  "water-heater-repair",
  "drain-unblocking",
  "bathroom-installation",
  "leak-detection",
  "hvac-heating",
];

const locationSlugs = [
  "new-york",
  "manhattan",
  "brooklyn",
  "queens",
  "bronx",
  "staten-island",
  "long-island",
  "westchester",
];

const blogSlugs = [
  "what-to-do-burst-pipe-emergency",
  "emergency-plumber-cost-nyc",
  "water-heater-not-working-checklist",
  "tank-vs-tankless-water-heater-nyc",
  "how-to-choose-plumber-nyc",
  "landlord-plumbing-responsibilities-nyc",
  "signs-clogged-drain-home",
  "toilet-wont-flush-fixes-nyc",
  "low-water-pressure-causes-nyc",
  "frozen-pipes-prevention-winter-nyc",
  "water-leak-ceiling-signs-nyc",
  "old-building-pipe-problems-nyc",
  "bathroom-remodel-cost-nyc",
  "plumber-new-york-emergency-guide",
];

function buildSitemapEntries() {
  const lastmod = new Date().toISOString();
  const entries = [];

  for (const page of staticPages) {
    entries.push({
      loc: page.path,
      changefreq: page.changefreq,
      priority: page.priority,
      lastmod,
    });
  }

  for (const slug of serviceSlugs) {
    entries.push({
      loc: `/services/${slug}`,
      changefreq: "weekly",
      priority: 0.9,
      lastmod,
    });
  }

  for (const slug of locationSlugs) {
    entries.push({
      loc: `/locations/${slug}`,
      changefreq: "weekly",
      priority: 0.9,
      lastmod,
    });
  }

  for (const slug of blogSlugs) {
    entries.push({
      loc: `/blog/${slug}`,
      changefreq: "monthly",
      priority: 0.7,
      lastmod,
    });
  }

  return entries;
}

/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl,
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  changefreq: "weekly",
  priority: 0.7,
  sitemapBaseFileName: "sitemap",
  outDir: "public",
  exclude: ["/404", "/500", "/_not-found", "/api/*"],
  robotsTxtOptions: {
    policies: [{ userAgent: "*", allow: "/" }],
    additionalSitemaps: [`${siteUrl}/sitemap.xml`],
  },
  transform: async (_config, path) => {
    if (path === "/") {
      return {
        loc: path,
        changefreq: "daily",
        priority: 1.0,
        lastmod: new Date().toISOString(),
      };
    }

    if (path.startsWith("/services/")) {
      const slug = path.replace("/services/", "");
      if (serviceSlugs.includes(slug)) {
        return {
          loc: path,
          changefreq: "weekly",
          priority: 0.9,
          lastmod: new Date().toISOString(),
        };
      }
    }

    if (path.startsWith("/locations/")) {
      const slug = path.replace("/locations/", "");
      if (locationSlugs.includes(slug)) {
        return {
          loc: path,
          changefreq: "weekly",
          priority: 0.9,
          lastmod: new Date().toISOString(),
        };
      }
    }

    if (path.startsWith("/blog/")) {
      const slug = path.replace("/blog/", "");
      if (blogSlugs.includes(slug)) {
        return {
          loc: path,
          changefreq: "monthly",
          priority: 0.7,
          lastmod: new Date().toISOString(),
        };
      }
    }

    const staticPage = staticPages.find((page) => page.path === path);
    if (staticPage) {
      return {
        loc: path,
        changefreq: staticPage.changefreq,
        priority: staticPage.priority,
        lastmod: new Date().toISOString(),
      };
    }

    return false;
  },
  additionalPaths: async () => buildSitemapEntries(),
};
