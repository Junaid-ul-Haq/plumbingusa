import Image from "next/image";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CallButton } from "@/components/ui/CallButton";
import { AnimateIn } from "@/components/ui/AnimateIn";

type PagePosterProps = {
  title: string;
  subtitle?: string;
  image: string;
  breadcrumbs: { label: string; href?: string }[];
  showCallButton?: boolean;
  page?: string;
  badge?: string;
};

export function PagePoster({
  title,
  subtitle,
  image,
  breadcrumbs,
  showCallButton = true,
  page,
  badge,
}: PagePosterProps) {
  return (
    <section className="relative min-h-[320px] overflow-hidden sm:min-h-[380px]">
      <Image
        src={image}
        alt=""
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/50" />
      <div className="hero-blob hero-blob-1 opacity-30" />
      <div className="hero-blob hero-blob-2 opacity-20" />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <AnimateIn animation="fade-in" duration={500}>
          <div className="breadcrumb-light">
            <Breadcrumbs items={breadcrumbs} />
          </div>
        </AnimateIn>

        {badge && (
          <AnimateIn animation="fade-up" delay={100}>
            <p className="mb-4 inline-flex items-center rounded-full bg-accent/90 px-4 py-1.5 text-sm font-semibold text-white shadow-lg">
              {badge}
            </p>
          </AnimateIn>
        )}

        <AnimateIn animation="fade-up" delay={200}>
          <h1 className="max-w-3xl text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            {title}
          </h1>
        </AnimateIn>

        {subtitle && (
          <AnimateIn animation="fade-up" delay={350}>
            <p className="mt-4 max-w-2xl text-lg text-slate-200">{subtitle}</p>
          </AnimateIn>
        )}

        {showCallButton && (
          <AnimateIn animation="fade-up" delay={500}>
            <div className="mt-8">
              <CallButton variant="primary" page={page} />
            </div>
          </AnimateIn>
        )}
      </div>
    </section>
  );
}
