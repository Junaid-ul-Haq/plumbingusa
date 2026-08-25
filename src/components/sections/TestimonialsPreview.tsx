import Link from "next/link";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { TestimonialSlider } from "@/components/ui/TestimonialSlider";
import { testimonials } from "@/lib/data/testimonials";

export function TestimonialsPreview() {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-20 sm:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(186,230,253,0.35),transparent_60%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimateIn animation="fade-up">
          <div className="text-center">
            <span className="inline-block rounded-full bg-sky-100 px-4 py-1.5 text-sm font-semibold text-sky-600">
              4.9★ Customer Reviews
            </span>
            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
              What Our Customers Say
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-slate-500">
              Real feedback from homeowners across New York City
            </p>
          </div>
        </AnimateIn>

        <AnimateIn animation="fade-up" delay={150}>
          <div className="mx-auto mt-14 max-w-4xl">
            <TestimonialSlider
              testimonials={testimonials.slice(0, 8)}
              variant="featured"
              autoPlayMs={6000}
            />
          </div>
        </AnimateIn>

        <AnimateIn animation="fade-up" delay={250}>
          <div className="mt-12 text-center">
            <Link
              href="/testimonials"
              className="btn-bounce inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/20"
            >
              View all {testimonials.length} reviews
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
