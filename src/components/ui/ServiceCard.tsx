import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/lib/data/services";
import { getServiceImage } from "@/lib/images";
import { ServiceIcon } from "./ServiceIcon";

type ServiceCardProps = {
  service: Service;
  variant?: "compact" | "detailed" | "featured";
};

export function ServiceCard({ service, variant = "compact" }: ServiceCardProps) {
  if (variant === "featured") {
    return (
      <Link
        href={`/services/${service.slug}`}
        className="card-hover group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg md:flex-row"
      >
        <div className="relative h-56 w-full shrink-0 overflow-hidden md:h-auto md:w-2/5 lg:w-1/2">
          <Image
            src={getServiceImage(service.slug)}
            alt={service.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-transparent md:bg-gradient-to-t" />
          <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wide text-white shadow-lg">
            Most Popular
          </span>
        </div>
        <div className="flex flex-1 flex-col justify-center p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <ServiceIcon slug={service.slug} className="h-6 w-6" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 group-hover:text-primary">
              {service.title}
            </h2>
          </div>
          <p className="mt-4 leading-relaxed text-slate-600">
            {service.shortDescription}
          </p>
          <ul className="mt-5 grid gap-2 sm:grid-cols-2">
            {service.features.map((feature) => (
              <li
                key={feature}
                className="flex items-center gap-2 text-sm text-slate-600"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                  <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                {feature}
              </li>
            ))}
          </ul>
          <span className="btn-bounce mt-6 inline-flex w-fit items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-accent/25">
            View {service.title}
            <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </span>
        </div>
      </Link>
    );
  }

  if (variant === "detailed") {
    return (
      <Link
        href={`/services/${service.slug}`}
        className="card-hover group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
      >
        <div className="relative h-52 overflow-hidden">
          <Image
            src={getServiceImage(service.slug)}
            alt={service.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/95 text-primary shadow backdrop-blur-sm">
                <ServiceIcon slug={service.slug} />
              </div>
              <h2 className="text-xl font-bold text-white drop-shadow-sm">
                {service.title}
              </h2>
            </div>
          </div>
        </div>
        <div className="flex flex-1 flex-col p-5">
          <p className="text-sm leading-relaxed text-slate-600">
            {service.shortDescription}
          </p>
          <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
            {service.features.slice(0, 3).map((feature) => (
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
          <span className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg border-2 border-primary/20 bg-primary/5 py-2.5 text-sm font-semibold text-primary transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-white">
            View {service.title}
            <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </span>
        </div>
      </Link>
    );
  }

  // compact (homepage preview)
  return (
    <Link
      href={`/services/${service.slug}`}
      className="card-hover group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
    >
      <div className="relative h-44 overflow-hidden">
        <Image
          src={getServiceImage(service.slug)}
          alt={service.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/70 to-transparent" />
        <div className="absolute bottom-3 left-3 flex h-10 w-10 items-center justify-center rounded-lg bg-white/90 text-primary shadow backdrop-blur-sm">
          <ServiceIcon slug={service.slug} />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold text-slate-900 group-hover:text-primary">
          {service.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
          {service.shortDescription}
        </p>
        <span className="mt-4 inline-flex items-center text-sm font-semibold text-accent">
          Learn more
          <svg className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </span>
      </div>
    </Link>
  );
}
