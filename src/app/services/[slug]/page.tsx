import Link from "next/link";
import { notFound } from "next/navigation";
import { CallButton } from "@/components/ui/CallButton";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { PagePoster } from "@/components/sections/PagePoster";
import { CTASection } from "@/components/sections/CTASection";
import { BreadcrumbJsonLd, FaqJsonLd } from "@/components/seo/JsonLd";
import {
  getServiceBySlug,
  getAllServiceSlugs,
} from "@/lib/data/services";
import { getServiceImage } from "@/lib/images";
import { buildMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return buildMetadata({
    title: service.title,
    description: service.shortDescription,
    path: `/services/${slug}`,
    keywords: service.keywords,
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: "Services", href: "/services" },
          { name: service.title, href: `/services/${slug}` },
        ]}
      />
      <FaqJsonLd faqs={service.faqs} />

      <PagePoster
        title={service.title}
        subtitle={service.shortDescription}
        image={getServiceImage(slug)}
        badge="Professional Service"
        page={`service-${slug}`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <AnimateIn animation="fade-up">
              <section>
                <h2 className="text-2xl font-bold text-slate-900">
                  About Our {service.title} Service
                </h2>
                <p className="mt-4 leading-relaxed text-slate-600">
                  {service.description}
                </p>
              </section>
            </AnimateIn>

            <AnimateIn animation="fade-up" delay={150}>
              <section className="mt-10">
                <h2 className="text-2xl font-bold text-slate-900">
                  Frequently Asked Questions
                </h2>
                <div className="mt-6 space-y-4">
                  {service.faqs.map((faq, i) => (
                    <div
                      key={faq.question}
                      className="card-hover rounded-xl border border-slate-200 bg-white p-5"
                    >
                      <h3 className="font-semibold text-slate-900">
                        {faq.question}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </AnimateIn>
          </div>

          <aside>
            <AnimateIn animation="slide-right" delay={200}>
              <div className="sticky top-24 rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-6 shadow-lg">
              <h2 className="font-semibold text-slate-900">What You Get</h2>
              <ul className="mt-4 space-y-3">
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-sm text-slate-600"
                  >
                    <svg className="mt-0.5 h-4 w-4 shrink-0 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <CallButton
                  variant="primary"
                  className="w-full"
                  page={`service-sidebar-${slug}`}
                />
              </div>
              </div>
            </AnimateIn>
          </aside>
        </div>

        <div className="mt-12 border-t border-slate-200 pt-8">
          <h2 className="text-lg font-semibold text-slate-900">
            Other Services
          </h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {getAllServiceSlugs()
              .filter((s) => s !== slug)
              .map((s) => {
                const other = getServiceBySlug(s);
                if (!other) return null;
                return (
                  <li key={s}>
                    <Link
                      href={`/services/${s}`}
                      className="rounded-full border border-slate-200 px-4 py-1.5 text-sm text-slate-600 transition-colors hover:border-primary hover:text-primary"
                    >
                      {other.title}
                    </Link>
                  </li>
                );
              })}
          </ul>
        </div>
      </div>

      <CTASection page={`service-cta-${slug}`} />
    </>
  );
}
