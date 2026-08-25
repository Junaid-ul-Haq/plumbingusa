export const images = {
  hero: "https://images.unsplash.com/photo-1534430480872-3498386e7856?w=1200&q=80",
  heroCard:
    "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&q=80",
  servicesBanner:
    "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1200&q=80",
  locationsBanner:
    "https://images.unsplash.com/photo-1534430480872-3498386e7856?w=1200&q=80",
  cta: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=1200&q=80",
  services: {
    "emergency-plumbing":
      "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=600&q=80",
    "water-heater-repair":
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    "drain-unblocking":
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&q=80",
    "bathroom-installation":
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=600&q=80",
    "leak-detection":
      "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=600&q=80",
    "hvac-heating":
      "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=600&q=80",
  },
  locations: {
    "new-york":
      "https://images.unsplash.com/photo-1534430480872-3498386e7856?w=600&q=80",
    manhattan:
      "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=600&q=80",
    brooklyn:
      "https://images.unsplash.com/photo-1514565131-fce0801e5785?w=600&q=80",
    queens:
      "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=600&q=80",
    bronx:
      "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=600&q=80",
    "staten-island":
      "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&q=80",
    "long-island":
      "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=600&q=80",
    westchester:
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&q=80",
    default:
      "https://images.unsplash.com/photo-1534430480872-3498386e7856?w=600&q=80",
  },
  posters: [
    {
      title: "24/7 Emergency Response",
      subtitle: "Burst pipes, leaks & urgent repairs in NYC",
      href: "/services/emergency-plumbing",
      image:
        "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=800&q=80",
    },
    {
      title: "Plumbers in Manhattan",
      subtitle: "45-minute average response time",
      href: "/locations/manhattan",
      image:
        "https://images.unsplash.com/photo-1514565131-fce0801e5785?w=800&q=80",
    },
    {
      title: "Water Heater Experts NYC",
      subtitle: "Licensed & insured NYC technicians",
      href: "/services/water-heater-repair",
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    },
  ],
} as const;

export function getServiceImage(slug: string): string {
  return (
    images.services[slug as keyof typeof images.services] ??
    images.hero
  );
}

export function getLocationImage(slug: string): string {
  return (
    images.locations[slug as keyof typeof images.locations] ??
    images.locations.default
  );
}
