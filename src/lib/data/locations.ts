export type Location = {
  slug: string;
  city: string;
  region: string;
  description: string;
  keywords: string[];
  areas: string[];
  responseTime: string;
};

export const locations: Location[] = [
  {
    slug: "new-york",
    city: "New York City",
    region: "New York",
    description:
      "Looking for a trusted plumber in New York City? Our licensed and insured plumbers cover all five boroughs with fast 24/7 emergency response. From burst pipes and water heater failures to clogged drains and bathroom remodels — we serve homeowners, renters and property managers across NYC.",
    keywords: [
      "plumber in New York City",
      "emergency plumber NYC",
      "NYC plumber near me",
      "24 hour plumber New York",
    ],
    areas: [
      "Manhattan",
      "Brooklyn",
      "Queens",
      "Bronx",
      "Staten Island",
      "Midtown",
      "Lower Manhattan",
      "Upper West Side",
    ],
    responseTime: "Within 60 minutes",
  },
  {
    slug: "manhattan",
    city: "Manhattan",
    region: "New York, NY",
    description:
      "Emergency plumbing in Manhattan for apartments, condos, brownstones and commercial buildings. We handle high-rise leaks, burst pipes, water heater failures and drain blockages across Midtown, the Upper East Side, Upper West Side, Harlem, Tribeca and the Financial District.",
    keywords: [
      "plumber in Manhattan",
      "emergency plumber Manhattan NYC",
      "Manhattan plumber near me",
      "Midtown plumber",
    ],
    areas: [
      "Midtown",
      "Upper East Side",
      "Upper West Side",
      "Harlem",
      "Tribeca",
      "Financial District",
      "Chelsea",
      "East Village",
      "SoHo",
      "Washington Heights",
    ],
    responseTime: "Within 45–60 minutes",
  },
  {
    slug: "brooklyn",
    city: "Brooklyn",
    region: "New York, NY",
    description:
      "Local Brooklyn plumbers for emergency repairs, water heaters, drain cleaning and bathroom installations. We serve Williamsburg, Park Slope, Bushwick, Bay Ridge, Flatbush and neighborhoods across the borough with same-day availability.",
    keywords: [
      "plumber in Brooklyn",
      "emergency plumber Brooklyn",
      "Brooklyn plumber near me",
      "Williamsburg plumber",
    ],
    areas: [
      "Williamsburg",
      "Park Slope",
      "Bushwick",
      "Bay Ridge",
      "Flatbush",
      "Bedford-Stuyvesant",
      "Downtown Brooklyn",
      "Greenpoint",
      "Crown Heights",
      "Bensonhurst",
    ],
    responseTime: "Within 60 minutes",
  },
  {
    slug: "queens",
    city: "Queens",
    region: "New York, NY",
    description:
      "Reliable plumbing services in Queens for single-family homes, co-ops and multi-family buildings. Emergency call-outs, leak detection, drain cleaning and water heater repair across Astoria, Flushing, Jamaica, Long Island City and Forest Hills.",
    keywords: [
      "plumber in Queens",
      "emergency plumber Queens NYC",
      "Queens plumber near me",
      "Astoria plumber",
    ],
    areas: [
      "Astoria",
      "Long Island City",
      "Flushing",
      "Jamaica",
      "Forest Hills",
      "Jackson Heights",
      "Bayside",
      "Rego Park",
      "Ridgewood",
      "Elmhurst",
    ],
    responseTime: "Within 60 minutes",
  },
  {
    slug: "bronx",
    city: "Bronx",
    region: "New York, NY",
    description:
      "Professional plumbers serving the Bronx with 24/7 emergency response. Burst pipes, clogged drains, water heater repair and bathroom plumbing across Riverdale, Fordham, Pelham Bay, Morris Park and surrounding neighborhoods.",
    keywords: [
      "plumber in the Bronx",
      "emergency plumber Bronx NYC",
      "Bronx plumber near me",
      "Riverdale plumber",
    ],
    areas: [
      "Riverdale",
      "Fordham",
      "Pelham Bay",
      "Morris Park",
      "Concourse",
      "Kingsbridge",
      "Parkchester",
      "Throgs Neck",
      "Mott Haven",
      "Co-op City",
    ],
    responseTime: "Within 60–75 minutes",
  },
  {
    slug: "staten-island",
    city: "Staten Island",
    region: "New York, NY",
    description:
      "Trusted Staten Island plumbers for emergency repairs, drain cleaning, water heaters and bathroom installations. Fast local response across St. George, Tottenville, Great Kills, New Dorp and neighborhoods throughout the borough.",
    keywords: [
      "plumber in Staten Island",
      "emergency plumber Staten Island",
      "Staten Island plumber near me",
    ],
    areas: [
      "St. George",
      "Tottenville",
      "Great Kills",
      "New Dorp",
      "Port Richmond",
      "West Brighton",
      "Annadale",
      "Eltingville",
    ],
    responseTime: "Within 75 minutes",
  },
  {
    slug: "long-island",
    city: "Long Island",
    region: "New York",
    description:
      "Plumbing services across Long Island including Nassau and Suffolk County. Emergency repairs, water heater service, drain cleaning and bathroom remodeling for homes and businesses in Hempstead, Garden City, Huntington, Babylon and nearby communities.",
    keywords: [
      "plumber Long Island NY",
      "emergency plumber Nassau County",
      "Long Island plumber near me",
      "Suffolk County plumber",
    ],
    areas: [
      "Hempstead",
      "Garden City",
      "Huntington",
      "Babylon",
      "Great Neck",
      "Massapequa",
      "Smithtown",
      "Commack",
      "Rockville Centre",
      "Freeport",
    ],
    responseTime: "Within 90 minutes",
  },
  {
    slug: "westchester",
    city: "Westchester County",
    region: "New York",
    description:
      "Licensed plumbers serving Westchester County with emergency plumbing, water heater repair, drain cleaning and leak detection. We cover Yonkers, White Plains, New Rochelle, Scarsdale, Mount Vernon and surrounding NY suburbs.",
    keywords: [
      "plumber Westchester NY",
      "emergency plumber Yonkers",
      "Westchester plumber near me",
      "White Plains plumber",
    ],
    areas: [
      "Yonkers",
      "White Plains",
      "New Rochelle",
      "Scarsdale",
      "Mount Vernon",
      "Rye",
      "Tarrytown",
      "Peekskill",
      "Port Chester",
      "Mamaroneck",
    ],
    responseTime: "Within 90 minutes",
  },
];

export function getLocationBySlug(slug: string): Location | undefined {
  return locations.find((l) => l.slug === slug);
}

export function getAllLocationSlugs(): string[] {
  return locations.map((l) => l.slug);
}
