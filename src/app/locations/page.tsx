import { PagePoster } from "@/components/sections/PagePoster";
import { CTASection } from "@/components/sections/CTASection";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { LocationCard } from "@/components/ui/LocationCard";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { locations } from "@/lib/data/locations";
import { images } from "@/lib/images";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Plumber Locations in New York",
  description:
    "Find a local plumber in Manhattan, Brooklyn, Queens, the Bronx, Staten Island, Long Island and Westchester. Fast 24/7 emergency plumbing across NYC.",
  path: "/locations",
  keywords: [
    "plumber NYC",
    "plumber in Manhattan",
    "plumber in Brooklyn",
    "plumber in Queens",
    "plumber near me New York",
  ],
});

export default function LocationsPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: "Locations", href: "/locations" },
        ]}
      />

      <PagePoster
        title="Plumbers Across New York"
        subtitle="Licensed and insured plumbers serving all five NYC boroughs, Long Island and Westchester. Fast 24/7 emergency response with transparent pricing."
        image={images.locationsBanner}
        badge={`${locations.length} NY Service Areas`}
        showCallButton
        page="locations-index"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Locations" },
        ]}
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <AnimateIn animation="fade-up">
          <div className="flex flex-wrap justify-center gap-2">
            {locations.map((loc) => (
              <a
                key={loc.slug}
                href={`#${loc.slug}`}
                className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-sm font-medium text-slate-600 shadow-sm transition-all hover:border-primary hover:bg-primary hover:text-white"
              >
                📍 {loc.city}
              </a>
            ))}
          </div>
        </AnimateIn>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {locations.map((location, i) => (
            <AnimateIn key={location.slug} animation="fade-up" delay={i * 80}>
              <div id={location.slug}>
                <LocationCard location={location} variant="detailed" />
              </div>
            </AnimateIn>
          ))}
        </div>

        <AnimateIn animation="scale-in" delay={200}>
          <div className="mt-16 overflow-hidden rounded-2xl bg-gradient-to-br from-primary via-primary-light to-primary">
            <div className="grid gap-6 p-6 sm:grid-cols-3 sm:p-8">
              {[
                {
                  icon: "🗽",
                  title: "All NYC Boroughs",
                  text: "Manhattan, Brooklyn, Queens, Bronx & Staten Island covered",
                },
                {
                  icon: "⚡",
                  title: "60-Min Response",
                  text: "Fastest response in Manhattan, Brooklyn and Queens",
                },
                {
                  icon: "📞",
                  title: "24/7 Availability",
                  text: "Emergency plumbers on call day and night across NYC",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl bg-white/10 p-5 text-white backdrop-blur-sm"
                >
                  <span className="text-3xl">{item.icon}</span>
                  <h3 className="mt-3 font-bold">{item.title}</h3>
                  <p className="mt-1 text-sm text-slate-300">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </AnimateIn>
      </div>

      <CTASection
        title="Need a Plumber in Your Area?"
        subtitle="We serve all of New York City, Long Island and Westchester. Call us and we'll dispatch your nearest available NYC technician."
        page="locations-index"
      />
    </>
  );
}
