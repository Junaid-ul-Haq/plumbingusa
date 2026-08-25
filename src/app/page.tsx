import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { PromoBanners } from "@/components/sections/PromoBanners";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { LocationsPreview } from "@/components/sections/LocationsPreview";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { TestimonialsPreview } from "@/components/sections/TestimonialsPreview";
import { CTASection } from "@/components/sections/CTASection";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Emergency Plumber NYC",
  description:
    "Licensed 24/7 emergency plumbers in New York City. Water heater repair, drain cleaning and bathroom installations across Manhattan, Brooklyn, Queens, the Bronx, Staten Island, Long Island and Westchester.",
  path: "/",
  keywords: [
    "plumber NYC",
    "emergency plumber New York",
    "plumber near me NYC",
    "24 hour plumber Manhattan",
    "licensed plumber Brooklyn",
  ],
});

export default function HomePage() {
  return (
    <>
      <Hero
        title="Trusted NYC Plumbers — Available 24/7"
        subtitle="Emergency plumbing, water heater repair, drain cleaning and bathroom remodeling across New York City and the metro area. Licensed, insured and ready when you need us."
        page="home"
      />
      <TrustBar />
      <PromoBanners />
      <ServicesPreview />
      <LocationsPreview />
      <WhyChooseUs />
      <TestimonialsPreview />
      <CTASection page="home-cta" />
    </>
  );
}
