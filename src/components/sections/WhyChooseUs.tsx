const features = [
  {
    title: "24/7 Emergency Response",
    description:
      "Available around the clock, 365 days a year. When you need us most, we're there.",
    icon: "🕐",
  },
  {
    title: "Licensed & Insured",
    description:
      "All work carried out by licensed, bonded and insured plumbing professionals.",
    icon: "✅",
  },
  {
    title: "Transparent Pricing",
    description:
      "Upfront quotes with no hidden fees. You know the cost before we start.",
    icon: "💵",
  },
  {
    title: "Fully Bonded",
    description:
      "Complete liability coverage for your peace of mind on every job.",
    icon: "🛡️",
  },
  {
    title: "Fast Response Times",
    description:
      "Average 60-minute arrival in Manhattan, Brooklyn and Queens.",
    icon: "⚡",
  },
  {
    title: "1-Year Guarantee",
    description:
      "All workmanship backed by a 1-year guarantee for your confidence.",
    icon: "🔧",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Why Choose Us?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600">
            Trusted by thousands of homeowners across New York City.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="card-hover group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 text-2xl transition-transform group-hover:scale-110">
                {feature.icon}
              </div>
              <h3 className="mt-4 font-semibold text-slate-900">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
