import Image from "next/image";
import { CallButton } from "@/components/ui/CallButton";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { images } from "@/lib/images";

type CTASectionProps = {
  title?: string;
  subtitle?: string;
  page?: string;
};

export function CTASection({
  title = "Need a Plumber Now?",
  subtitle = "Our NYC technicians are standing by 24/7. Call now for fast, reliable plumbing across New York City and the metro area.",
  page = "cta",
}: CTASectionProps) {
  return (
    <section className="relative overflow-hidden py-16 sm:py-20">
      <Image
        src={images.cta}
        alt=""
        fill
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-primary/90" />
      <div className="hero-blob hero-blob-1 opacity-20" />

      <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <AnimateIn animation="scale-in">
          <h2 className="text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-300">{subtitle}</p>
          <div className="mt-8 flex justify-center">
            <CallButton variant="primary" page={page} />
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
