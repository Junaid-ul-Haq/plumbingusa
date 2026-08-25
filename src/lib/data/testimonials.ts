export type Testimonial = {
  id: string;
  name: string;
  location: string;
  rating: number;
  text: string;
  service: string;
  date: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Sarah Mitchell",
    location: "Manhattan, NY",
    rating: 5,
    text: "Called at 2am with a burst pipe flooding our kitchen. They arrived within 45 minutes and had it sorted quickly. Professional, friendly and fairly priced. Highly recommend.",
    service: "Emergency Plumbing",
    date: "2025-11-12",
  },
  {
    id: "2",
    name: "James Patterson",
    location: "Brooklyn, NY",
    rating: 5,
    text: "Our water heater broke down in December and they came the same day. The technician explained everything clearly and the repair has been perfect since. Excellent service.",
    service: "Water Heater Repair",
    date: "2025-12-03",
  },
  {
    id: "3",
    name: "Emma Richardson",
    location: "Queens, NY",
    rating: 5,
    text: "Clogged drain causing a terrible smell — cleared within an hour using their hydro-jetting equipment. Very tidy work and no mess left behind.",
    service: "Drain Cleaning",
    date: "2026-01-18",
  },
  {
    id: "4",
    name: "David Hughes",
    location: "Upper West Side, NY",
    rating: 5,
    text: "Full bathroom remodel completed on time and on budget. Great communication throughout the project. The finish is outstanding.",
    service: "Bathroom Remodeling",
    date: "2026-02-22",
  },
  {
    id: "5",
    name: "Priya Sharma",
    location: "Astoria, Queens",
    rating: 5,
    text: "Found a hidden leak behind our wall that two other companies missed. Their detection equipment saved us thousands in potential damage.",
    service: "Leak Detection",
    date: "2026-03-05",
  },
  {
    id: "6",
    name: "Michael O'Brien",
    location: "Bronx, NY",
    rating: 5,
    text: "Boiler repair transformed our heating — apartment is warm and comfortable now. Fair quote, punctual and knowledgeable technician.",
    service: "HVAC & Heating",
    date: "2026-04-01",
  },
  {
    id: "7",
    name: "Jennifer Lopez",
    location: "Williamsburg, Brooklyn",
    rating: 5,
    text: "Had a major pipe leak in our condo at 11pm. They were here in under an hour and stopped the damage before it got worse. Lifesavers!",
    service: "Emergency Plumbing",
    date: "2026-04-15",
  },
  {
    id: "8",
    name: "Robert Chen",
    location: "Long Island City, Queens",
    rating: 5,
    text: "Replaced our 15-year-old water heater with a tankless unit. The crew was professional, cleaned up perfectly, and explained the new system thoroughly.",
    service: "Water Heater Repair",
    date: "2026-04-28",
  },
  {
    id: "9",
    name: "Lisa Thompson",
    location: "Staten Island, NY",
    rating: 5,
    text: "Sewer line backup on a Sunday morning — they responded within 90 minutes and had everything flowing again by noon. Couldn't ask for better service.",
    service: "Drain Cleaning",
    date: "2026-05-10",
  },
  {
    id: "10",
    name: "Carlos Mendez",
    location: "Harlem, Manhattan",
    rating: 5,
    text: "Fixed a persistent low water pressure issue in our pre-war building. Took time to explain the old pipe problem and gave us options. Very honest pricing.",
    service: "Emergency Plumbing",
    date: "2026-05-22",
  },
  {
    id: "11",
    name: "Amanda Foster",
    location: "Park Slope, Brooklyn",
    rating: 5,
    text: "Our co-op board required licensed plumbers for a bathroom renovation — they handled permits, inspections and the work was flawless. Highly professional.",
    service: "Bathroom Remodeling",
    date: "2026-06-08",
  },
  {
    id: "12",
    name: "Kevin Walsh",
    location: "Yonkers, NY",
    rating: 5,
    text: "Annual HVAC maintenance on our furnace before winter. Technician was thorough, replaced a worn part, and our heating bills dropped noticeably.",
    service: "HVAC & Heating",
    date: "2026-06-20",
  },
  {
    id: "13",
    name: "Maria Santos",
    location: "Flushing, Queens",
    rating: 5,
    text: "Toilet overflow emergency in our restaurant — they came within the hour on a Friday night and got us back open for the dinner rush.",
    service: "Emergency Plumbing",
    date: "2026-07-05",
  },
  {
    id: "14",
    name: "Thomas Wright",
    location: "Riverdale, Bronx",
    rating: 5,
    text: "Old galvanized pipes were causing low pressure throughout our brownstone. They repiped with minimal disruption. Professional from start to finish.",
    service: "Emergency Plumbing",
    date: "2026-07-20",
  },
  {
    id: "15",
    name: "Rachel Kim",
    location: "Great Neck, Long Island",
    rating: 5,
    text: "Detected a slow leak using thermal imaging before it caused mold. Quick repair and they helped document everything for insurance.",
    service: "Leak Detection",
    date: "2026-08-01",
  },
];

export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

const avatarColors = [
  "bg-primary text-white",
  "bg-accent text-white",
  "bg-primary-light text-white",
  "bg-slate-700 text-white",
  "bg-emerald-600 text-white",
  "bg-violet-600 text-white",
];

export function getAvatarColor(id: string): string {
  const index = parseInt(id, 10) % avatarColors.length;
  return avatarColors[index] ?? avatarColors[0];
}
