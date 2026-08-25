import { AnimateIn } from "@/components/ui/AnimateIn";

const stats = [
  { value: "15+", label: "Years Experience", icon: "🏆" },
  { value: "10K+", label: "Happy Customers", icon: "⭐" },
  { value: "60min", label: "Avg Response", icon: "⚡" },
  { value: "24/7", label: "Emergency Cover", icon: "🔧" },
];

export function TrustBar() {
  return (
    <section className="relative z-10 -mt-8 mx-4 sm:mx-6 lg:mx-auto lg:max-w-6xl">
      <AnimateIn animation="fade-up" delay={400}>
        <div className="grid grid-cols-2 gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xl shadow-primary/10 sm:grid-cols-4 sm:gap-4 sm:p-6">
          {stats.map((stat, i) => (
            <AnimateIn key={stat.label} animation="scale-in" delay={500 + i * 100}>
              <div className="group flex flex-col items-center rounded-xl p-3 text-center transition-transform hover:scale-105 sm:p-4">
                <span className="text-2xl transition-transform group-hover:scale-110 sm:text-3xl">
                  {stat.icon}
                </span>
                <p className="mt-2 text-xl font-bold text-primary sm:text-2xl">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
                  {stat.label}
                </p>
              </div>
            </AnimateIn>
          ))}
        </div>
      </AnimateIn>
    </section>
  );
}
