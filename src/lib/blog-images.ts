export const blogImages: Record<string, string> = {
  "what-to-do-burst-pipe-emergency":
    "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=800&q=80",
  "emergency-plumber-cost-nyc":
    "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80",
  "water-heater-not-working-checklist":
    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
  "tank-vs-tankless-water-heater-nyc":
    "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800&q=80",
  "how-to-choose-plumber-nyc":
    "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80",
  "landlord-plumbing-responsibilities-nyc":
    "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80",
  "signs-clogged-drain-home":
    "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=800&q=80",
  "toilet-wont-flush-fixes-nyc":
    "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&q=80",
  "low-water-pressure-causes-nyc":
    "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80",
  "frozen-pipes-prevention-winter-nyc":
    "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80",
  "water-leak-ceiling-signs-nyc":
    "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&q=80",
  "old-building-pipe-problems-nyc":
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80",
  "bathroom-remodel-cost-nyc":
    "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=800&q=80",
  "plumber-new-york-emergency-guide":
    "https://images.unsplash.com/photo-1534430480872-3498386e7856?w=800&q=80",
  default:
    "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80",
};

export const blogBanner =
  "https://images.unsplash.com/photo-1514565131-fce0801e5785?w=1200&q=80";

export function getBlogImage(slug: string): string {
  return blogImages[slug] ?? blogImages.default;
}

export const blogCategories = [
  "All",
  "Emergency Tips",
  "Water Heater Advice",
  "Homeowner Guides",
  "Drain Care",
  "Cost Guides",
  "Local Guides",
] as const;
