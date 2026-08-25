import Link from "next/link";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { LocationCard } from "@/components/ui/LocationCard";
import { locations } from "@/lib/data/locations";

export function LocationsPreview() {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-16 sm:py-20">
      <div className="absolute -right-32 -top-32 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 h-64 w-64 rounded-full bg-accent/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimateIn animation="fade-up">
          <div className="text-center">
            <span className="inline-block rounded-full bg-primary/10 px-4 py-1 text-sm font-semibold text-primary">
              NYC & Metro Coverage
            </span>
            <h2 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">
              Plumbers Across New York
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-slate-600">
              Local NYC technicians in every borough plus Long Island and Westchester.
            </p>
          </div>
        </AnimateIn>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {locations.map((location, i) => (
            <AnimateIn key={location.slug} animation="scale-in" delay={i * 70}>
              <LocationCard location={location} variant="compact" />
            </AnimateIn>
          ))}
        </div>

        <AnimateIn animation="fade-up" delay={200}>
          <div className="mt-10 text-center">
            <Link
              href="/locations"
              className="btn-bounce inline-flex items-center rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white"
            >
              View all locations →
            </Link>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
