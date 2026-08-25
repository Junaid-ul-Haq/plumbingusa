import Link from "next/link";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { services } from "@/lib/data/services";
import { ServiceCard } from "@/components/ui/ServiceCard";

export function ServicesPreview() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimateIn animation="fade-up">
          <div className="text-center">
            <span className="inline-block rounded-full bg-accent/10 px-4 py-1 text-sm font-semibold text-accent">
              What We Do
            </span>
            <h2 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">
              Our Plumbing Services
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-slate-600">
              From emergency call-outs to full bathroom remodels — licensed
              technicians for every job.
            </p>
          </div>
        </AnimateIn>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <AnimateIn key={service.slug} animation="fade-up" delay={i * 80}>
              <ServiceCard service={service} variant="compact" />
            </AnimateIn>
          ))}
        </div>

        <AnimateIn animation="fade-up" delay={200}>
          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="btn-bounce inline-flex items-center rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white"
            >
              View all services →
            </Link>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
