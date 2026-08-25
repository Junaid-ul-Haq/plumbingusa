export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  keywords: string[];
  publishedAt: string;
  readTime: string;
  category: string;
  featured?: boolean;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "what-to-do-burst-pipe-emergency",
    title: "Burst Pipe in NYC: What to Do Before the Plumber Arrives",
    excerpt:
      "A burst pipe can flood a New York apartment in minutes. Follow these essential steps while waiting for an emergency plumber in NYC.",
    content: `A burst pipe is one of the most stressful plumbing emergencies a New York homeowner or renter can face — especially in older buildings with stacked plumbing. Acting quickly can save thousands in water damage.

**Step 1: Shut off the main water valve**
In NYC apartments, the shut-off may be in the basement, utility closet, or near the water meter. In houses, check the basement or where the main line enters. Turn clockwise to stop the flow.

**Step 2: Turn off electricity if water is near outlets**
If water is pooling near electrical outlets — common in NYC basements and ground-floor units — switch off the relevant circuit at your breaker panel immediately.

**Step 3: Drain the system**
Open all faucets to drain remaining water from the pipes and reduce pressure on the burst section.

**Step 4: Call a 24/7 emergency plumber in NYC**
Contact a licensed NYC plumber immediately. Reputable services aim for 60 minutes or less in Manhattan, Brooklyn and Queens.

**Step 5: Notify your building**
In co-ops and condos, alert the super or management company. Water can travel between units through shared walls and floors.

**Step 6: Document for insurance**
Take photos and videos of all damage for your renters or homeowners insurance claim.

**Prevention in NYC winters**
Insulate pipes in unheated areas before winter. Know your shut-off valve location before an emergency happens.`,
    keywords: ["burst pipe NYC", "what to do burst pipe", "emergency plumber NYC"],
    publishedAt: "2026-01-15",
    readTime: "4 min read",
    category: "Emergency Tips",
    featured: true,
  },
  {
    slug: "emergency-plumber-cost-nyc",
    title: "How Much Does an Emergency Plumber Cost in NYC? (2026 Guide)",
    excerpt:
      "Emergency plumber prices in New York City explained — service call fees, hourly rates and what affects the total cost in NYC.",
    content: `When a pipe bursts at midnight in your NYC apartment, cost is the last thing on your mind — but understanding New York pricing helps you avoid surprises.

**Typical emergency plumber costs in NYC**
Service call fees range from $150–$250 during standard hours and $200–$400 for after-hours emergencies. Hourly rates typically fall between $100–$175 in Manhattan and $85–$150 in outer boroughs.

**Why NYC costs more**
New York City prices run 30–50% above the national average due to licensing requirements, parking, building access rules, and higher operating costs.

**What affects the price?**
Borough, time of day, building type (co-op vs house), and parts required all influence the final bill. Manhattan emergencies typically cost more than outer borough calls.

**How to get a fair price**
Always ask for an estimate before work begins. Reputable NYC plumbers explain service fees upfront and provide written invoices.

**Is emergency plumbing covered by insurance?**
Many NYC renters and homeowners policies cover sudden water damage. Document everything with photos and notify your building management promptly.`,
    keywords: ["emergency plumber cost NYC", "plumber service call fee New York", "24 hour plumber price NYC"],
    publishedAt: "2026-01-22",
    readTime: "5 min read",
    category: "Cost Guides",
  },
  {
    slug: "water-heater-not-working-checklist",
    title: "Water Heater Not Working in NYC? A Troubleshooting Checklist",
    excerpt:
      "Before calling a licensed NYC plumber, check these common causes of water heater failures in New York apartments and homes.",
    content: `When you have no hot water in your NYC home, it's urgent — but some issues have simple fixes you can check first.

**Check the thermostat**
Ensure the water heater thermostat is set to 120°F (49°C) or your preferred temperature.

**Check the pilot light (gas units)**
If the pilot is out, follow the manufacturer's relighting instructions. In NYC, gas work may require a licensed professional — don't attempt complex gas repairs yourself.

**Check the circuit breaker (electric units)**
A tripped breaker is common in older NYC buildings. Reset once — if it trips again, call a licensed plumber or electrician.

**Check for error codes**
Tankless and modern units display fault codes. Note the code before calling — it helps diagnose faster.

**Building-wide outage?**
In NYC apartments, a building-wide hot water outage may be a boiler issue managed by your super — not your individual unit.

If you smell gas, leave the building and call 911 or Con Edison immediately. Never work on gas lines yourself.`,
    keywords: ["water heater not working NYC", "no hot water fix New York", "water heater repair NYC"],
    publishedAt: "2026-02-08",
    readTime: "5 min read",
    category: "Water Heater Advice",
  },
  {
    slug: "tank-vs-tankless-water-heater-nyc",
    title: "Tank vs Tankless Water Heater: Best Choice for NYC Homes",
    excerpt:
      "Compare tank and tankless water heaters for New York apartments, condos and houses — costs, space and NYC building considerations.",
    content: `Choosing the right water heater in New York affects your energy bills, space, and hot water availability for years.

**Traditional tank water heaters**
Store 30–80 gallons of heated water. Lower upfront cost ($1,000–$2,000 installed in NYC). Good for larger households. Common in NYC houses and some condo units with dedicated mechanical rooms.

**Tankless water heaters**
Heat water on demand — no storage tank. Higher upfront cost ($2,000–$4,500 installed in NYC) but more energy efficient. Ideal for space-constrained NYC apartments where a tank won't fit.

**NYC-specific considerations**
Co-op and condo boards may require approval for unit changes. Gas line capacity, venting requirements, and building rules all affect your choice. Always check with management before upgrading.

**Which should you choose?**
Large family in a house → tank often works best. Small apartment, space priority → tankless. Consult a licensed NYC plumber for a building-specific assessment.`,
    keywords: ["tank vs tankless water heater NYC", "best water heater New York", "tankless water heater cost NYC"],
    publishedAt: "2026-02-18",
    readTime: "6 min read",
    category: "Water Heater Advice",
  },
  {
    slug: "how-to-choose-plumber-nyc",
    title: "How to Choose a Reliable Plumber in New York City",
    excerpt:
      "What NYC homeowners and renters should look for when hiring a licensed plumber in New York.",
    content: `Choosing the right plumber in New York protects your home, your wallet and your peace of mind.

**NYC licensing (required)**
Plumbers in New York City must hold a valid NYC Department of Buildings license. Verify credentials before hiring — unlicensed operators are common and risky.

**Insurance and bonding**
Reputable NYC plumbers carry general liability insurance and workers' comp. Ask for proof before work begins — especially important in co-op and condo buildings.

**Transparent pricing**
Get a written estimate explaining service fees, hourly rates and parts costs. NYC emergency calls should never surprise you with hidden fees.

**Reviews and reputation**
Check Google reviews, Yelp and local NYC neighborhood forums. Consistent 4.5+ stars over many reviews is a good sign.

**Response time for emergencies**
For urgent issues, confirm estimated arrival time and true 24/7 availability across your borough.

Red flags: no license number, cash-only with no receipt, unwillingness to provide credentials, or no experience with NYC building types.`,
    keywords: ["how to choose a plumber NYC", "reliable plumber New York", "licensed plumber NYC"],
    publishedAt: "2026-03-20",
    readTime: "6 min read",
    category: "Homeowner Guides",
  },
  {
    slug: "landlord-plumbing-responsibilities-nyc",
    title: "Landlord Plumbing Responsibilities in NYC: What You Must Know",
    excerpt:
      "New York City landlord obligations for plumbing, heat, hot water and tenant rights under NYC housing law.",
    content: `If you're a NYC landlord, plumbing and heat aren't optional — they're legal obligations under New York housing law.

**NYC warranty of habitability**
Landlords must provide working plumbing, hot water, and heat. NYC Housing Maintenance Code sets specific standards — including heat from October 1 through May 31.

**Plumbing maintenance**
Landlords must maintain pipes, fixtures, and water heaters. Tenants report issues via 311 or directly; landlords must respond within a reasonable time.

**Emergency response**
No heat in winter, major leaks, or sewage backups require immediate action — typically within 24 hours. Failure can result in HPD violations and fines.

**Tenant responsibilities**
Tenants must report problems promptly. They may be liable for clogs caused by misuse (e.g., flushing wipes or grease).

**Penalties for non-compliance**
Tenants may withhold rent, sue for damages, or report violations to 311. HPD can issue fines and place liens on non-compliant properties.`,
    keywords: ["landlord plumbing responsibilities NYC", "NYC tenant rights plumbing", "NYC housing code plumbing"],
    publishedAt: "2026-03-28",
    readTime: "6 min read",
    category: "Homeowner Guides",
  },
  {
    slug: "signs-clogged-drain-home",
    title: "5 Warning Signs of a Clogged Drain in Your NYC Home",
    excerpt:
      "Catch drain clogs early in New York apartments and houses before they cause flooding, bad smells or expensive repairs.",
    content: `Clogged drains rarely happen overnight — especially in NYC's older buildings. Watch for these early warning signs:

**1. Slow draining water**
Water pooling in sinks, tubs or showers that drains slower than usual is often the first sign.

**2. Gurgling sounds**
Air trapped in pipes causes gurgling when water drains — common in older NYC stack systems.

**3. Unpleasant odors**
Trapped food, grease or waste decomposing in pipes creates foul smells from drains — frequent in pre-war buildings.

**4. Rising water in toilet**
Water rising higher than normal after flushing suggests a blockage in the drain line or shared stack.

**5. Multiple fixtures affected**
If several fixtures in your NYC apartment drain slowly at once, the clog is likely in the main line or building stack — call a professional promptly.`,
    keywords: ["clogged drain signs NYC", "drain cleaning New York", "blocked drain plumber NYC"],
    publishedAt: "2026-04-12",
    readTime: "4 min read",
    category: "Drain Care",
  },
  {
    slug: "toilet-wont-flush-fixes-nyc",
    title: "Toilet Won't Flush in NYC? 7 Quick Fixes Before Calling a Plumber",
    excerpt:
      "Common reasons your toilet won't flush in New York apartments — and simple fixes to try safely.",
    content: `A toilet that won't flush is inconvenient — especially in a one-bathroom NYC apartment. Before paying for an emergency call-out, try these fixes:

**1. Check the flapper chain**
Open the tank lid and ensure the chain connects the handle to the flapper.

**2. Is the water supply on?**
Check the shut-off valve behind the toilet is fully open.

**3. Low water level in tank**
Water should be about 1 inch below the overflow tube. Adjust the fill valve if needed.

**4. Faulty flapper**
A worn flapper causes weak flushes. Replacement flappers cost $5–$15.

**5. Clogged toilet**
Use a plunger first. In NYC apartments, a clog may affect neighbors below — act quickly.

**6. Building water pressure issue**
If multiple fixtures are affected, the issue may be building-wide — contact your super.

**7. When to call a plumber**
If sewage backs up, multiple fixtures are affected, or DIY attempts fail — call a NYC drain specialist.`,
    keywords: ["toilet won't flush NYC", "toilet not flushing fix New York", "clogged toilet plumber NYC"],
    publishedAt: "2026-04-20",
    readTime: "5 min read",
    category: "Drain Care",
  },
  {
    slug: "low-water-pressure-causes-nyc",
    title: "Low Water Pressure in NYC: Causes and Fixes",
    excerpt:
      "Why is your water pressure low in New York? Common causes in NYC apartments and when you need a plumber.",
    content: `Weak shower pressure and slow-filling tubs are frustrating — and very common in NYC's older buildings.

**Common causes in NYC**
Partially closed main shut-off valve, mineral buildup in old galvanized pipes, corroded pipes in pre-war buildings, hidden leaks, and building-wide pressure issues from aging infrastructure.

**Whole-building vs single fixture**
One slow tap → likely a clogged aerator or faulty fixture. All taps affected → main line, building pump, or municipal supply issue — contact your super first.

**NYC-specific factors**
Many pre-war buildings have original galvanized or cast-iron pipes that restrict flow. Co-op buildings may have shared pressure systems affecting multiple units.

**Plumber solutions**
Replacing old pipework, installing a pressure booster pump ($400–$1,200 installed in NYC), or upgrading supply lines can dramatically improve flow.`,
    keywords: ["low water pressure NYC", "water pressure problems New York", "improve water pressure NYC apartment"],
    publishedAt: "2026-05-02",
    readTime: "5 min read",
    category: "Homeowner Guides",
  },
  {
    slug: "frozen-pipes-prevention-winter-nyc",
    title: "Frozen Pipes in NYC: Prevention and Emergency Steps",
    excerpt:
      "Protect your New York pipes from freezing. Prevention tips and emergency steps for NYC homeowners and renters.",
    content: `Frozen pipes are a leading cause of burst pipes in New York during cold snaps — especially in unheated areas of older buildings.

**Which pipes are most at risk in NYC?**
Pipes in unheated basements, exterior walls, rooftop water tanks, and garden-level apartments. Outdoor hose bibs and sprinkler lines freeze frequently.

**Prevention tips**
Insulate exposed pipes with foam sleeves. Keep heat at minimum 55°F when away. Open cabinet doors under sinks on cold nights. Disconnect garden hoses before winter.

**If a pipe freezes**
Shut off the main water valve. Open the affected faucet. Thaw slowly with a hairdryer — never use an open flame.

**NYC winter reality**
New York sees significant frozen pipe claims every winter — especially in older buildings in the Bronx, Queens and Staten Island with exposed plumbing.

**After thawing**
Check for leaks as the pipe warms. Even a small crack can burst under pressure and flood your apartment.`,
    keywords: ["frozen pipes NYC", "prevent frozen pipes New York", "burst pipe prevention NYC winter"],
    publishedAt: "2026-05-15",
    readTime: "5 min read",
    category: "Emergency Tips",
  },
  {
    slug: "water-leak-ceiling-signs-nyc",
    title: "Water Leak in Ceiling NYC: Signs and What to Do Immediately",
    excerpt:
      "Brown stains, sagging ceilings or dripping water in your NYC apartment? Identify the source and act fast.",
    content: `A ceiling leak in a NYC apartment can cause structural damage, mold growth and costly repairs — especially with stacked plumbing between floors.

**Warning signs**
Brown or yellow water stains, bubbling paint, sagging ceiling panels, dripping water, and musty mold smell.

**Common causes in NYC**
Leaking pipes in the apartment above, failed shower pan seals, leaking water heaters, roof leaks (top floor), and neighbor leaks in co-op and condo buildings.

**Immediate steps**
Place buckets to catch drips. Move furniture and valuables. Take photos for insurance. Notify your building super immediately — the leak may originate from another unit.

**Finding the source**
Water travels through concrete and plaster — the stain location isn't always the leak source. Check the unit above and inspect fixture connections.

**When to call a professional**
Hidden leaks require leak detection specialists. Many NYC insurance policies cover trace-and-access — check your policy.`,
    keywords: ["water leak ceiling NYC", "ceiling leak signs New York", "leak detection NYC apartment"],
    publishedAt: "2026-05-28",
    readTime: "5 min read",
    category: "Emergency Tips",
  },
  {
    slug: "old-building-pipe-problems-nyc",
    title: "Old Building Pipe Problems in NYC: What Homeowners Should Know",
    excerpt:
      "Galvanized pipes, cast iron stacks and lead service lines are common in NYC's older buildings. Learn the warning signs.",
    content: `New York's housing stock includes thousands of pre-war buildings with aging plumbing systems that need special attention.

**Common pipe types in NYC**
Galvanized steel (1920s–1960s), cast iron stacks (pre-war buildings), copper (1960s–present), and in some older areas, lead service lines connecting to the city main.

**Warning signs of failing pipes**
Discolored water, low pressure, frequent clogs, pinhole leaks, and rising water bills without increased usage.

**Cast iron stack issues**
Shared vertical stacks in NYC apartment buildings corrode from the inside. Symptoms include recurring clogs on lower floors and sewage odors.

**Repiping options**
Partial repiping of affected sections, full apartment repiping, or building-wide stack replacement depending on severity and building rules.

**Average repair cost in NYC**
Pipe repairs range from $300–$1,500 for localized fixes. Full apartment repiping can cost $5,000–$15,000+ depending on building size and access.`,
    keywords: ["old pipes NYC", "galvanized pipes New York", "cast iron pipe repair NYC", "repiping NYC apartment"],
    publishedAt: "2026-06-01",
    readTime: "5 min read",
    category: "Local Guides",
  },
  {
    slug: "bathroom-remodel-cost-nyc",
    title: "How Much Does a Bathroom Remodel Cost in NYC? (2026 Prices)",
    excerpt:
      "Complete breakdown of bathroom remodeling costs in New York City — budget, mid-range and premium installations.",
    content: `Planning a bathroom renovation in New York? NYC pricing is significantly higher than the national average.

**Average bathroom remodel costs in NYC**
Budget refresh (fixture swap, minimal tile): $8,000–$15,000. Mid-range full remodel: $15,000–$35,000. Premium/luxury bathroom: $35,000–$75,000+.

**Why NYC costs more**
Labor rates, permit fees, co-op board requirements, limited access (walk-ups, no elevator), and material delivery challenges all increase costs 30–50% above national averages.

**What's included in a typical quote?**
Demolition, plumbing rough-in, fixtures, tile, electrical, ventilation, and NYC permits where required.

**Timeline in NYC**
Straightforward remodel: 2–3 weeks. Full gut renovation with layout changes and co-op approval: 4–8 weeks.

**Tips to save money**
Keep the same layout. Buy fixtures during sales. Get at least three written quotes from licensed NYC plumbers.`,
    keywords: ["bathroom remodel cost NYC", "bathroom renovation price New York", "bathroom installation cost NYC"],
    publishedAt: "2026-06-05",
    readTime: "6 min read",
    category: "Cost Guides",
  },
  {
    slug: "plumber-new-york-emergency-guide",
    title: "Emergency Plumber in New York City: How to Find One Fast",
    excerpt:
      "Need an emergency plumber in NYC? Response times, average costs and what to expect across all boroughs.",
    content: `New York's density and traffic make finding a fast emergency plumber challenging. Here's what you need to know.

**Average emergency response times in NYC**
Reputable services aim for 60 minutes or less in Manhattan, Brooklyn and Queens. The Bronx and Staten Island may take 60–90 minutes depending on traffic.

**Emergency plumber costs in New York**
NYC prices run 30–50% above the national average. Expect service call fees of $150–$250 and hourly rates of $100–$175.

**Areas we cover**
All five boroughs — Manhattan, Brooklyn, Queens, Bronx and Staten Island — plus Long Island and Westchester County.

**What qualifies as a plumbing emergency?**
Burst pipes, major leaks, no water supply, sewage backups, flooding, and complete water heater failure in winter.

**How to verify your plumber**
Confirm NYC licensing, insurance, and online reviews. Ask for an upfront estimate. Avoid unlicensed cash-only operators.

**While waiting for your plumber**
Shut off the main water valve for leaks. Move valuables away from water. Document damage with photos. Notify your building super.`,
    keywords: ["emergency plumber New York", "plumber in NYC", "24 hour plumber New York", "emergency plumber Manhattan"],
    publishedAt: "2026-06-18",
    readTime: "5 min read",
    category: "Local Guides",
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getAllBlogSlugs(): string[] {
  return blogPosts.map((p) => p.slug);
}

export function getFeaturedPost(): BlogPost | undefined {
  return blogPosts.find((p) => p.featured) ?? blogPosts[0];
}

export function getRelatedPosts(slug: string, limit = 3): BlogPost[] {
  const current = getBlogPostBySlug(slug);
  if (!current) return blogPosts.slice(0, limit);
  return blogPosts
    .filter((p) => p.slug !== slug)
    .sort((a, b) => {
      const aMatch = a.category === current.category ? 1 : 0;
      const bMatch = b.category === current.category ? 1 : 0;
      return bMatch - aMatch;
    })
    .slice(0, limit);
}
