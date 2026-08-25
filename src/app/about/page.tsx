import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CTASection } from "@/components/sections/CTASection";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const metadata = buildMetadata({
  title: "About Us",
  description: `Learn about ${siteConfig.name} — trusted NYC plumbers since ${siteConfig.founded}. Licensed, bonded and insured, serving all five boroughs 24/7.`,
  path: "/about",
});

const stats = [
  { value: "15+", label: "Years Experience" },
  { value: "10,000+", label: "Jobs Completed" },
  { value: "4.9★", label: "Average Rating" },
  { value: "24/7", label: "Emergency Cover" },
];

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: "About Us", href: "/about" },
        ]}
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "About Us" },
          ]}
        />

        <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
          About {siteConfig.name}
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-slate-600">
          Since {siteConfig.founded}, we&apos;ve been providing reliable plumbing
          and HVAC services to homeowners and businesses across New York City,
          Long Island and Westchester County.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-center"
            >
              <p className="text-3xl font-bold text-primary">{stat.value}</p>
              <p className="mt-1 text-sm text-slate-600">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          <section>
            <h2 className="text-2xl font-bold text-slate-900">Our Mission</h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              To deliver fast, honest and professional plumbing services that
              homeowners can trust — every time, day or night. We believe
              everyone deserves access to a licensed plumber when they need one,
              without inflated prices or hidden fees.
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              Our team of licensed and insured technicians undergo continuous
              training to stay current with codes, technology and best
              practices. We treat every property as if it were our own.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900">
              Qualifications & Standards
            </h2>
            <ul className="mt-4 space-y-3">
              {[
                "NYC-licensed plumbers on every job",
                "General liability insurance & bonding",
                "Code-compliant installations",
                "Manufacturer-approved for major water heater brands",
                "Background-checked technicians for your security",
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
      </div>

      <CTASection page="about" />
    </>
  );
}
