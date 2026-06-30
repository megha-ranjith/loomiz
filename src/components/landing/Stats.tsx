import { Smile, ShoppingBag, Users, Star } from "lucide-react";
import { Reveal } from "./Reveal";
import { CountUp } from "./CountUp";

const STATS = [
  {
    icon: Smile,
    value: 1250,
    suffix: "+",
    label: "Happy Boutiques",
    separator: true,
  },
  { icon: ShoppingBag, value: 85, suffix: "K+", label: "Orders Managed" },
  {
    icon: Users,
    value: 250000,
    suffix: "+",
    label: "Customers Connected",
    separator: true,
  },
  {
    icon: Star,
    value: 4.8,
    suffix: "/5",
    label: "Average Rating",
    decimals: 1,
  },
];

export function Stats() {
  return (
    <section id="stats" className="mx-auto max-w-7xl px-5 lg:px-8">
      <Reveal className="relative overflow-hidden rounded-3xl bg-[#073f33] px-6 py-12 shadow-card">
        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gold/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 left-10 h-56 w-56 rounded-full bg-[#073f33]/60 blur-3xl" />
        <div className="relative grid grid-cols-2 gap-8 md:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="text-center text-white">
              <s.icon size={28} className="mx-auto text-gold" />
              <p className="mt-3 font-serif text-3xl font-bold sm:text-4xl">
                <CountUp
                  to={s.value}
                  suffix={s.suffix}
                  decimals={s.decimals ?? 0}
                  separator={s.separator}
                />
              </p>
              <p className="mt-1 text-sm text-white/75">{s.label}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
