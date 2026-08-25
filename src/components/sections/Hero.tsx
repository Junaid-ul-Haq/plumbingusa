import Image from "next/image";
import Link from "next/link";
import { CallButton } from "@/components/ui/CallButton";
import { images } from "@/lib/images";

type HeroProps = {
  title: string;
  subtitle: string;
  showCallButton?: boolean;
  page?: string;
};

export function Hero({
  title,
  subtitle,
  showCallButton = true,
  page = "home",
}: HeroProps) {
  return (
    <section className="relative min-h-[520px] overflow-hidden sm:min-h-[600px]">
      <div className="absolute inset-0">
        <Image
          src={images.hero}
          alt=""
          fill
          priority
          className="hero-image-zoom object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/85 to-primary/60" />
      </div>

      <div className="hero-blob hero-blob-1 opacity-40" />
      <div className="hero-blob hero-blob-2 opacity-30" />

      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative mx-auto flex max-w-7xl flex-col px-4 py-16 sm:px-6 sm:py-24 lg:flex-row lg:items-center lg:gap-12 lg:px-8 lg:py-28">
        <div className="max-w-2xl flex-1">
          <p className="hero-enter shimmer-badge mb-4 inline-flex items-center rounded-full px-4 py-1.5 text-sm font-semibold text-accent-light">
            24/7 Emergency Service in NYC
          </p>
          <h1 className="hero-enter hero-enter-delay-1 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl xl:text-6xl">
            {title}
          </h1>
          <p className="hero-enter hero-enter-delay-2 mt-5 text-lg leading-relaxed text-slate-200 sm:text-xl">
            {subtitle}
          </p>
          {showCallButton && (
            <div className="hero-enter hero-enter-delay-3 mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <CallButton variant="primary" page={page} />
              <Link
                href="/contact"
                className="btn-bounce inline-flex items-center justify-center rounded-lg border-2 border-white/40 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white/15 sm:text-base"
              >
                Get a Free Quote
              </Link>
            </div>
          )}

          <div className="hero-enter hero-enter-delay-4 mt-10 flex flex-wrap gap-3">
            {["Licensed & Insured", "Fully Bonded", "No Hidden Fees"].map(
              (pill) => (
                <span
                  key={pill}
                  className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm"
                >
                  ✓ {pill}
                </span>
              )
            )}
          </div>
        </div>

        <div className="hero-enter hero-enter-delay-2 mt-10 hidden lg:block lg:mt-0 lg:w-[380px] lg:shrink-0 xl:w-[420px]">
          <div className="relative overflow-hidden rounded-2xl border border-white/20 shadow-2xl shadow-black/30">
            <Image
              src={images.heroCard}
              alt="Professional plumber serving New York City"
              width={420}
              height={525}
              className="aspect-[4/5] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <p className="text-3xl font-bold text-accent-light">4.9★</p>
              <p className="mt-1 text-sm text-slate-200">
                Rated by 2,000+ NYC homeowners
              </p>
              <div className="mt-4 flex items-center gap-2">
                <span className="flex h-2 w-2 animate-pulse rounded-full bg-green-400" />
                <span className="text-xs font-medium text-green-300">
                  Technicians available now
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
