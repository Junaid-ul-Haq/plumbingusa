export type Service = {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  keywords: string[];
  features: string[];
  faqs: { question: string; answer: string }[];
};

export const services: Service[] = [
  {
    slug: "emergency-plumbing",
    title: "Emergency Plumbing NYC",
    shortDescription:
      "24/7 emergency plumber in New York City. Burst pipes, leaks and urgent repairs — we respond fast across all boroughs.",
    description:
      "When a plumbing emergency strikes in New York, you need a licensed technician on site fast. Our insured plumbers are available 24 hours a day across Manhattan, Brooklyn, Queens, the Bronx, Staten Island, Long Island and Westchester. From burst pipes and major leaks to overflowing toilets and no hot water, we diagnose and fix the problem quickly with transparent NYC pricing and no hidden fees.",
    keywords: [
      "emergency plumber NYC",
      "24 hour plumber New York",
      "emergency plumber near me",
      "burst pipe repair NYC",
    ],
    features: [
      "Available 24/7 across NYC & metro NY",
      "Average 60-minute response in NYC",
      "NYC-licensed & insured plumbers",
      "Upfront pricing before work begins",
    ],
    faqs: [
      {
        question: "How quickly can an emergency plumber arrive in NYC?",
        answer:
          "In Manhattan, Brooklyn and Queens we aim to reach you within 60 minutes. The Bronx, Staten Island, Long Island and Westchester typically within 60–90 minutes depending on traffic and location.",
      },
      {
        question: "Do you charge a service call fee in New York?",
        answer:
          "We provide clear pricing before work begins. Emergency service fees may apply outside standard hours and are always explained upfront — typical NYC service calls range from $150–$250.",
      },
    ],
  },
  {
    slug: "water-heater-repair",
    title: "Water Heater Repair NYC",
    shortDescription:
      "Expert water heater repair and replacement in New York. Licensed technicians for tank, tankless, gas and electric units.",
    description:
      "No hot water in your NYC apartment or home means an urgent problem. Our licensed plumbers repair and replace all water heater types including tank, tankless, gas and electric units common in New York buildings. We offer same-day repairs, annual maintenance and honest advice on whether repair or replacement is the best option for your building type.",
    keywords: [
      "water heater repair NYC",
      "water heater repair near me",
      "hot water heater plumber New York",
      "tankless water heater repair NYC",
    ],
    features: [
      "Licensed NYC plumbers",
      "All major brands covered",
      "Same-day appointments in NYC",
      "1-year guarantee on repairs",
    ],
    faqs: [
      {
        question: "How much does water heater repair cost in NYC?",
        answer:
          "NYC costs vary by fault — minor repairs from around $200, major component replacements from $350+. We provide a quote after diagnosis. NYC prices are typically 20–30% above national averages.",
      },
      {
        question: "Should I repair or replace my water heater?",
        answer:
          "If your unit is over 10 years old and repair costs exceed 50% of a new unit, replacement is often more economical — especially in older NYC buildings. We give honest advice.",
      },
    ],
  },
  {
    slug: "drain-unblocking",
    title: "Drain Cleaning NYC",
    shortDescription:
      "Clogged drains cleared fast in New York. Kitchen sinks, toilets, main lines and camera inspections.",
    description:
      "Blocked drains cause unpleasant smells, slow drainage and potential flooding — common in NYC apartments and older homes. Our drain specialists use hydro-jetting, snaking and video camera inspections to locate and clear blockages in sinks, toilets, showers and main sewer lines across New York City and the metro area.",
    keywords: [
      "drain cleaning NYC",
      "clogged drain plumber New York",
      "blocked toilet plumber NYC",
      "sewer line cleaning NYC",
    ],
    features: [
      "Hydro-jetting & snaking",
      "Video camera inspections",
      "Trenchless solutions where possible",
      "Upfront quotes on inspection",
    ],
    faqs: [
      {
        question: "What causes clogged drains in NYC homes?",
        answer:
          "Common causes include grease buildup, hair, flushable wipes, tree roots in older sewer lines, and cast-iron pipe corrosion in pre-war buildings. We identify the root cause to prevent recurrence.",
      },
      {
        question: "Can you clear drains without digging?",
        answer:
          "Yes — most blockages are cleared with jetting or snaking. We only recommend excavation when pipes are damaged or collapsed, which is common in older NYC properties.",
      },
    ],
  },
  {
    slug: "bathroom-installation",
    title: "Bathroom Remodeling NYC",
    shortDescription:
      "Complete bathroom remodeling in New York — design, plumbing, fixtures and finishing by experienced NYC pros.",
    description:
      "Transform your NYC bathroom with our end-to-end remodeling service. From co-op and condo upgrades to full bathroom renovations in brownstones and single-family homes, our team handles plumbing, fixture installation, tile work and final connections. We work with your chosen fixtures and ensure everything meets NYC building codes and co-op board requirements.",
    keywords: [
      "bathroom remodeling NYC",
      "bathroom plumber near me",
      "bathroom renovation New York",
      "bathroom installation cost NYC",
    ],
    features: [
      "Full project management",
      "NYC code-compliant installations",
      "Co-op & condo experience",
      "Free design consultation",
    ],
    faqs: [
      {
        question: "How long does a bathroom remodel take in NYC?",
        answer:
          "A standard bathroom renovation typically takes 1–3 weeks depending on scope, building access rules, and co-op approval timelines.",
      },
      {
        question: "Do you supply the bathroom fixtures?",
        answer:
          "We can supply recommended fixtures or work with products you've purchased. We'll confirm compatibility and NYC code compliance before installation.",
      },
    ],
  },
  {
    slug: "leak-detection",
    title: "Leak Detection NYC",
    shortDescription:
      "Hidden leak detection in New York using thermal imaging and acoustic equipment. Stop water damage early.",
    description:
      "Undetected leaks waste water, increase bills and cause structural damage — especially in NYC's older buildings with shared walls and stacked plumbing. Our leak detection specialists use thermal imaging, acoustic listening devices and tracer gas to pinpoint hidden leaks in walls, floors and pipes without unnecessary damage.",
    keywords: [
      "leak detection NYC",
      "hidden leak plumber New York",
      "water leak repair NYC",
      "slab leak detection NYC",
    ],
    features: [
      "Non-invasive detection methods",
      "Thermal & acoustic technology",
      "Insurance documentation provided",
      "Same-day detection in NYC",
    ],
    faqs: [
      {
        question: "How do I know if I have a hidden leak in my NYC home?",
        answer:
          "Signs include unexplained high water bills, damp patches on walls or ceilings, mold, low water pressure, or the sound of running water when taps are off — common in older NYC apartments.",
      },
      {
        question: "Will you need to break walls to find the leak?",
        answer:
          "Our detection equipment locates leaks precisely, minimizing disruption — important in NYC co-ops and condos where access is limited.",
      },
    ],
  },
  {
    slug: "hvac-heating",
    title: "HVAC & Heating NYC",
    shortDescription:
      "HVAC installation, furnace repair and heating system service across New York City and metro NY.",
    description:
      "Keep your New York home comfortable through harsh winters with our HVAC services. We install new systems, repair furnaces and boilers, flush heating systems to improve efficiency, and fix faulty valves, pumps and radiators common in NYC buildings. Our technicians ensure your system runs reliably all winter.",
    keywords: [
      "HVAC plumber NYC",
      "furnace repair New York",
      "heating system repair NYC",
      "boiler repair NYC",
    ],
    features: [
      "Boiler & furnace repair",
      "Radiator & steam heat service",
      "Ductwork repair & replacement",
      "Smart thermostat setup",
    ],
    faqs: [
      {
        question: "How often should my heating system be serviced in NYC?",
        answer:
          "Annual maintenance is recommended before winter — especially for boilers and steam radiators common in NYC pre-war buildings.",
      },
      {
        question: "Do you repair boilers and steam heat?",
        answer:
          "Yes — our licensed technicians handle boilers, steam radiators, furnaces, heat pumps and connected plumbing components found throughout New York buildings.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getAllServiceSlugs(): string[] {
  return services.map((s) => s.slug);
}
