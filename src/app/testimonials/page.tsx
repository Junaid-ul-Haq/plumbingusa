import { PagePoster } from "@/components/sections/PagePoster";
import { CTASection } from "@/components/sections/CTASection";
import { TestimonialSlider } from "@/components/ui/TestimonialSlider";
import { TestimonialMarquee } from "@/components/ui/TestimonialMarquee";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { testimonials } from "@/lib/data/testimonials";
import { images } from "@/lib/images";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Customer Testimonials",
  description:
    "Read real reviews from NYC homeowners who used our emergency plumbing, water heater repair and drain cleaning services. 4.9 star average rating.",
  path: "/testimonials",
  keywords: ["plumber reviews NYC", "plumber testimonials New York", "trusted plumber NYC"],
});

const stats = [
  { value: "4.9★", label: "Average Rating", icon: "⭐" },
  { value: "2,000+", label: "Happy Customers", icon: "👥" },
  { value: "15", label: "Verified Reviews", icon: "✓" },
  { value: "98%", label: "Would Recommend", icon: "💯" },
];

export default function TestimonialsPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: "Testimonials", href: "/testimonials" },
        ]}
      />

      <PagePoster
        title="Customer Testimonials"
        subtitle="Real reviews from homeowners across New York City — trusted for emergency plumbing, water heaters, drain cleaning and more."
        image={images.cta}
        badge="4.9★ Average Rating"
        showCallButton={false}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Testimonials" },
        ]}
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        {/* Stats strip */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
          {stats.map((stat, i) => (
            <AnimateIn key={stat.label} animation="scale-in" delay={i * 80}>
              <div className="group rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-6 text-center shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8">
                <span className="text-3xl transition-transform duration-300 group-hover:scale-110 sm:text-4xl">
                  {stat.icon}
                </span>
                <p className="mt-3 text-3xl font-bold text-primary sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm font-medium text-slate-500 sm:text-base">
                  {stat.label}
                </p>
              </div>
            </AnimateIn>
          ))}
        </div>

        {/* Main slider section */}
        <div className="relative mt-16 overflow-hidden rounded-[2rem] bg-slate-50 px-4 py-14 sm:mt-20 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(186,230,253,0.4),transparent_70%)]" />

          <AnimateIn animation="fade-up">
            <div className="relative text-center">
              <span className="inline-block rounded-full bg-sky-100 px-5 py-2 text-sm font-semibold text-sky-600">
                Verified Reviews
              </span>
              <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
                Customer Testimonials
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-slate-500">
                One story at a time — auto-advances every few seconds
              </p>
            </div>
          </AnimateIn>

          <AnimateIn animation="fade-up" delay={200}>
            <div className="relative mx-auto mt-12 max-w-4xl">
              <TestimonialSlider testimonials={testimonials} variant="featured" />
            </div>
          </AnimateIn>
        </div>

        {/* Marquee section */}
        <div className="mt-20">
          <AnimateIn animation="fade-up">
            <h2 className="text-center text-2xl font-bold text-slate-900 sm:text-3xl">
              More Reviews From Across NYC
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-center text-slate-500">
              Continuous scroll of verified customer feedback
            </p>
          </AnimateIn>
          <div className="mt-10">
            <TestimonialMarquee testimonials={testimonials} />
          </div>
        </div>
      </div>

      <CTASection page="testimonials" />
    </>
  );
}
