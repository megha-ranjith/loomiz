import {
  Briefcase,
  Compass,
  MessageSquare,
  ShoppingBag,
  CalendarCheck,
  PieChart,
  ArrowRight,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Reveal } from "./Reveal";

interface Feature {
  icon: LucideIcon;
  title: string;
  desc: string;
  cta: string;
  to: string;
  tone: "green" | "gold";
  highlights?: string[];
}

const FEATURES: Feature[] = [
  {
    icon: Briefcase,
    title: "Business Management",
    desc: "Manage orders, customers, staff, payments, calendar and more — all from one beautiful dashboard built for boutiques.",
    cta: "Explore TailorPro",
    to: "/pricing",
    tone: "green",
    highlights: ["Orders & invoicing", "Staff & payroll", "Smart calendar", "Secure payments"],
  },
  {
    icon: Compass,
    title: "Fashion Discovery",
    desc: "Explore trends, outfits, reels, designers and boutiques near you.",
    cta: "Explore Luh Style",
    to: "/luh-style",
    tone: "gold",
  },
  {
    icon: MessageSquare,
    title: "Connect & Engage",
    desc: "Chat with customers, share updates, and build strong relationships.",
    cta: "Learn More",
    to: "/resources",
    tone: "green",
  },
  {
    icon: ShoppingBag,
    title: "Grow Your Brand",
    desc: "Build your online presence, showcase collections and attract more customers.",
    cta: "Get Started",
    to: "/pricing",
    tone: "gold",
  },
  {
    icon: CalendarCheck,
    title: "Appointments & Bookings",
    desc: "Let customers book fittings and consultations with ease.",
    cta: "Learn More",
    to: "/resources",
    tone: "green",
  },
  {
    icon: PieChart,
    title: "Analytics & Reports",
    desc: "Track performance, revenue, and customer insights to grow faster.",
    cta: "Learn More",
    to: "/resources",
    tone: "gold",
  },
];

export function Features() {
  return (
    <section id="features" className="relative overflow-hidden py-20 lg:py-28">
      {/* ambient backdrop */}
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-gold/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-0 -z-10 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />

      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-gold-soft/40 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.15em] text-accent-foreground ring-1 ring-gold/30">
            <Sparkles size={13} className="text-gold" /> One platform · zero juggling
          </span>
          <h2 className="mt-5 font-serif text-3xl font-bold sm:text-4xl lg:text-5xl">
            Everything you need,{" "}
            <span className="text-gradient-green">beautifully connected</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            From business management to customer discovery — Loómiz brings every tool your
            boutique needs into a single, elegant workspace.
          </p>
        </Reveal>

        <div className="mt-14 grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => {
            const featured = i === 0;
            return (
              <Reveal
                key={f.title}
                delay={(i % 3) * 0.08}
                className={featured ? "sm:col-span-2 lg:col-span-2 lg:row-span-2" : ""}
              >
                <Link
                  to={f.to}
                  className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-7 transition-all duration-500 hover:-translate-y-2 ${
                    featured
                      ? "bg-gradient-to-br from-primary via-primary to-primary-deep text-primary-foreground shadow-card"
                      : "border border-border bg-card shadow-soft hover:border-gold/50 hover:shadow-card"
                  }`}
                >
                  {/* gradient ring on hover */}
                  <span className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 ring-1 ring-inset ring-gold/40 transition-opacity duration-500 group-hover:opacity-100" />

                  {/* moving glow */}
                  <span
                    className={`pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full blur-3xl transition-all duration-700 group-hover:scale-125 ${
                      featured ? "bg-gold/30" : "bg-gold/0 group-hover:bg-gold/20"
                    }`}
                  />

                  {/* index badge */}
                  <span
                    className={`absolute right-6 top-6 font-serif text-5xl font-bold leading-none transition-all duration-500 group-hover:scale-110 ${
                      featured ? "text-primary-foreground/10" : "text-foreground/[0.04]"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <div className="relative">
                    <span
                      className={`flex items-center justify-center rounded-2xl shadow-soft transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 ${
                        featured ? "h-16 w-16" : "h-12 w-12"
                      } ${
                        featured
                          ? "bg-primary-foreground/15 text-gold"
                          : f.tone === "green"
                            ? "bg-primary/10 text-primary"
                            : "bg-gold/15 text-gold"
                      }`}
                    >
                      <f.icon size={featured ? 30 : 22} />
                    </span>

                    <h3
                      className={`mt-5 font-bold ${
                        featured ? "font-serif text-2xl sm:text-3xl" : "text-lg text-foreground"
                      }`}
                    >
                      {f.title}
                    </h3>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        featured ? "max-w-md text-primary-foreground/80" : "text-muted-foreground"
                      }`}
                    >
                      {f.desc}
                    </p>

                    {f.highlights && (
                      <ul className="mt-6 grid max-w-md grid-cols-2 gap-2.5">
                        {f.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex items-center gap-2 rounded-xl bg-primary-foreground/10 px-3 py-2 text-xs font-medium text-primary-foreground/90 backdrop-blur transition-colors hover:bg-primary-foreground/15"
                          >
                            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                            {h}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <span
                    className={`relative mt-6 inline-flex items-center gap-1.5 text-sm font-semibold transition-all group-hover:gap-3 ${
                      featured ? "text-gold" : "text-primary"
                    }`}
                  >
                    {f.cta}
                    <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
