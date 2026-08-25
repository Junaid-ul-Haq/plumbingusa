import Link from "next/link";
import { notFound } from "next/navigation";
import { CallButton } from "@/components/ui/CallButton";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { PagePoster } from "@/components/sections/PagePoster";
import { CTASection } from "@/components/sections/CTASection";
import { BreadcrumbJsonLd, LocalBusinessJsonLd } from "@/components/seo/JsonLd";
import {
  getLocationBySlug,
  getAllLocationSlugs,
} from "@/lib/data/locations";
import { services } from "@/lib/data/services";
import { getLocationImage } from "@/lib/images";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

type Props = {
  params: Promise<{ city: string }>;
};

export async function generateStaticParams() {
  return getAllLocationSlugs().map((city) => ({ city }));
}

export async function generateMetadata({ params }: Props) {
  const { city } = await params;
  const location = getLocationBySlug(city);
  if (!location) return {};

  return buildMetadata({
    title: `Plumber in ${location.city}`,
    description: location.description.slice(0, 160),
    path: `/locations/${city}`,
    keywords: location.keywords,
  });
}

export default async function LocationPage({ params }: Props) {
  const { city } = await params;
  const location = getLocationBySlug(city);
  if (!location) notFound();

  return (
    <>
      <LocalBusinessJsonLd
        pageUrl={`${siteConfig.url}/locations/${city}`}
        areaServed={location.city}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: "Locations", href: "/locations" },
          {
            name: `Plumber in ${location.city}`,
            href: `/locations/${city}`,
          },
        ]}
      />

      <PagePoster
        title={`Plumber in ${location.city}`}
        subtitle={location.description}
        image={getLocationImage(city)}
        badge={`${location.region} · ${location.responseTime}`}
        page={`location-${city}`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Locations", href: "/locations" },
          { label: `Plumber in ${location.city}` },
        ]}
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <section>
              <h2 className="text-2xl font-bold text-slate-900">
                Areas We Cover in {location.city}
              </h2>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {location.areas.map((area) => (
                  <li
                    key={area}
                    className="flex items-center gap-2 text-sm text-slate-600"
                  >
                    <svg className="h-4 w-4 shrink-0 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {area}
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-10">
              <h2 className="text-2xl font-bold text-slate-900">
                Plumbing Services in {location.city}
              </h2>
              <p className="mt-4 text-slate-600">
                Our {location.city} team provides the full range of domestic and
                commercial plumbing services. Whether you need an emergency
                plumber at midnight or a planned bathroom remodel, we have
                local technicians ready to help.
              </p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {services.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                    >
                      {service.title} in {location.city}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-10">
              <h2 className="text-2xl font-bold text-slate-900">
                Why Choose Us in {location.city}?
              </h2>
              <ul className="mt-4 space-y-3">
                {[
                  `${location.responseTime} average response in ${location.city}`,
                  "Licensed and insured local plumbers",
                  "Transparent, affordable pricing",
                  "Available 24/7 for emergencies",
                  "1-year guarantee on all work",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-slate-600"
                  >
                    <svg className="mt-0.5 h-4 w-4 shrink-0 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside>
            <div className="sticky top-24 space-y-6">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
                <h2 className="font-semibold text-slate-900">
                  Need a Plumber in {location.city}?
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Call now for immediate assistance or to book a same-day
                  appointment.
                </p>
                <div className="mt-4">
                  <CallButton
                    variant="primary"
                    className="w-full"
                    page={`location-sidebar-${city}`}
                  />
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 p-6">
                <h2 className="font-semibold text-slate-900">
                  Other NY Service Areas
                </h2>
                <ul className="mt-4 space-y-2">
                  {getAllLocationSlugs()
                    .filter((s) => s !== city)
                    .slice(0, 5)
                    .map((s) => {
                      const loc = getLocationBySlug(s);
                      if (!loc) return null;
                      return (
                        <li key={s}>
                          <Link
                            href={`/locations/${s}`}
                            className="text-sm text-primary hover:underline"
                          >
                            Plumber in {loc.city}
                          </Link>
                        </li>
                      );
                    })}
                  <li>
                    <Link
                      href="/locations"
                      className="text-sm font-semibold text-accent hover:underline"
                    >
                      View all locations →
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <CTASection
        title={`Emergency Plumber in ${location.city}`}
        subtitle={`Available 24/7 across ${location.region}. Call ${siteConfig.phone.display} for immediate help.`}
        page={`location-cta-${city}`}
      />
    </>
  );
}
