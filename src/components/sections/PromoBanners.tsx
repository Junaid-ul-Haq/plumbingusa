import Image from "next/image";
import Link from "next/link";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { images } from "@/lib/images";

export function PromoBanners() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimateIn animation="fade-up">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Why Homeowners Choose Us
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-slate-600">
              Fast, reliable and affordable — trusted across New York City.
            </p>
          </div>
        </AnimateIn>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {images.posters.map((poster, i) => (
            <AnimateIn key={poster.href} animation="fade-up" delay={i * 150}>
              <Link
                href={poster.href}
                className="poster-card group relative block overflow-hidden rounded-2xl shadow-lg"
              >
                <div className="relative aspect-[4/5] sm:aspect-[3/4]">
                  <Image
                    src={poster.image}
                    alt={poster.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/60 to-transparent opacity-90 transition-opacity group-hover:opacity-95" />
                  <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                    <span className="mb-2 inline-flex w-fit rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wide">
                      Featured
                    </span>
                    <h3 className="text-xl font-bold sm:text-2xl">
                      {poster.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-200">
                      {poster.subtitle}
                    </p>
                    <span className="mt-4 inline-flex items-center text-sm font-semibold text-accent-light transition-transform group-hover:translate-x-2">
                      Learn more →
                    </span>
                  </div>
                </div>
              </Link>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
