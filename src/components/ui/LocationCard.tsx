import Image from "next/image";
import Link from "next/link";
import type { Location } from "@/lib/data/locations";
import { getLocationImage } from "@/lib/images";

type LocationCardProps = {
  location: Location;
  variant?: "compact" | "detailed" | "featured";
};

export function LocationCard({ location, variant = "detailed" }: LocationCardProps) {
  if (variant === "featured") {
    return (
      <Link
        href={`/locations/${location.slug}`}
        className="card-hover group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg md:flex-row"
      >
        <div className="relative h-56 w-full shrink-0 overflow-hidden md:h-auto md:w-2/5 lg:w-1/2">
          <Image
            src={getLocationImage(location.slug)}
            alt={`Plumber in ${location.city}`}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/85 to-transparent md:bg-gradient-to-t" />
          <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wide text-white shadow-lg">
            Fastest Response
          </span>
        </div>
        <div className="flex flex-1 flex-col justify-center p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-2xl">
              📍
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900 group-hover:text-primary">
                Plumber in {location.city}
              </h2>
              <p className="text-sm text-slate-500">{location.region}</p>
            </div>
          </div>
          <p className="mt-4 leading-relaxed text-slate-600">
            {location.description.slice(0, 220)}...
          </p>
          <div className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-accent/10 px-4 py-1.5 text-sm font-semibold text-accent">
            ⚡ {location.responseTime}
          </div>
          <ul className="mt-5 flex flex-wrap gap-2">
            {location.areas.slice(0, 5).map((area) => (
              <li
                key={area}
                className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-600"
              >
                {area}
              </li>
            ))}
            {location.areas.length > 5 && (
              <li className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-500">
                +{location.areas.length - 5} more
              </li>
            )}
          </ul>
          <span className="btn-bounce mt-6 inline-flex w-fit items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-accent/25">
            Plumber in {location.city}
            <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </span>
        </div>
      </Link>
    );
  }

  if (variant === "compact") {
    return (
      <Link
        href={`/locations/${location.slug}`}
        className="card-hover group relative block overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
      >
        <div className="relative h-32 overflow-hidden">
          <Image
            src={getLocationImage(location.slug)}
            alt={`Plumber in ${location.city}`}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            sizes="(max-width: 768px) 50vw, 25vw"
          />
          <div className="absolute inset-0 bg-primary/50 mix-blend-multiply transition-opacity group-hover:opacity-70" />
          <h3 className="absolute bottom-3 left-3 text-lg font-bold text-white drop-shadow">
            {location.city}
          </h3>
        </div>
        <div className="p-4">
          <p className="text-xs text-slate-500">{location.region}</p>
          <p className="mt-2 text-xs font-semibold text-accent">
            ⚡ {location.responseTime}
          </p>
        </div>
      </Link>
    );
  }

  // detailed
  return (
    <Link
      href={`/locations/${location.slug}`}
      className="card-hover group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
    >
      <div className="relative h-48 overflow-hidden">
        <Image
          src={getLocationImage(location.slug)}
          alt={`Plumber in ${location.city}`}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <p className="text-xs font-medium uppercase tracking-wider text-accent-light">
            {location.region}
          </p>
          <h2 className="mt-1 text-xl font-bold text-white drop-shadow-sm">
            Plumber in {location.city}
          </h2>
        </div>
        <span className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold text-accent shadow backdrop-blur-sm">
          ⚡ {location.responseTime}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm leading-relaxed text-slate-600">
          {location.description.slice(0, 130)}...
        </p>
        <ul className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4">
          {location.areas.slice(0, 4).map((area) => (
            <li
              key={area}
              className="rounded-md bg-slate-50 px-2 py-0.5 text-xs text-slate-500"
            >
              {area}
            </li>
          ))}
        </ul>
        <span className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg border-2 border-primary/20 bg-primary/5 py-2.5 text-sm font-semibold text-primary transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-white">
          View {location.city} Plumber
          <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </span>
      </div>
    </Link>
  );
}
