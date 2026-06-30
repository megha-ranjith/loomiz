import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Sparkles } from "lucide-react";
import { PageHero } from "@/components/landing/PageHero";
import { Reveal } from "@/components/landing/Reveal";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — Simple Plans for Every Boutique | Loómiz" },
      {
        name: "description",
        content:
          "Choose the Loómiz plan that fits your boutique — Starter, Growth or Atelier. Transparent monthly and yearly pricing with no hidden fees.",
      },
      { property: "og:title", content: "Pricing — Loómiz" },
      {
        property: "og:description",
        content: "Simple, transparent pricing for tailoring businesses.",
      },
    ],
  }),
  component: Pricing,
});

const PLANS = [
  {
    name: "Starter",
    monthly: 0,
    yearly: 0,
    tagline: "For new boutiques finding their feet.",
    features: [
      "Up to 50 orders / mo",
      "Basic dashboard",
      "1 staff account",
      "Luh Style profile",
      "Community support",
    ],
    featured: false,
  },
  {
    name: "Growth",
    monthly: 999,
    yearly: 9990,
    tagline: "For growing boutiques that want more.",
    features: [
      "Unlimited orders",
      "Bookings & calendar",
      "5 staff accounts",
      "Analytics & reports",
      "Priority support",
      "Featured on Luh Style",
    ],
    featured: true,
  },
  {
    name: "Atelier",
    monthly: 2499,
    yearly: 24990,
    tagline: "For established ateliers at scale.",
    features: [
      "Everything in Growth",
      "Unlimited staff",
      "Advanced analytics",
      "Dedicated manager",
      "Custom branding",
      "API access",
    ],
    featured: false,
  },
];

function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title={
          <>
            Plans that grow{" "}
            <span className="text-gradient-green">with you</span>
          </>
        }
        subtitle="Start free, upgrade when you're ready. No hidden fees, cancel anytime."
      />

      <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-8 lg:pb-28">
        <Reveal className="mb-12 flex items-center justify-center gap-3">
          <span
            className={`text-sm font-medium ${!yearly ? "text-foreground" : "text-muted-foreground"}`}
          >
            Monthly
          </span>
          <button
            onClick={() => setYearly((v) => !v)}
            role="switch"
            aria-checked={yearly}
            aria-label="Toggle yearly billing"
            className={`relative h-7 w-12 rounded-full transition-colors ${yearly ? "bg-primary" : "bg-border"}`}
          >
            <span
              className={`absolute top-1 h-5 w-5 rounded-full bg-card shadow-soft transition-all ${yearly ? "left-6" : "left-1"}`}
            />
          </button>
          <span
            className={`text-sm font-medium ${yearly ? "text-foreground" : "text-muted-foreground"}`}
          >
            Yearly
          </span>
          <span className="rounded-full bg-gold-soft/40 px-2.5 py-1 text-xs font-bold text-accent-foreground">
            Save 2 months
          </span>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-3">
          {PLANS.map((plan, i) => {
            const price = yearly ? plan.yearly : plan.monthly;
            return (
              <Reveal key={plan.name} delay={i * 0.1}>
                <article
                  className={`relative flex h-full flex-col rounded-3xl border p-8 shadow-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-card ${
                    plan.featured
                      ? "border-gold/50 bg-gradient-to-br from-primary to-primary-deep text-primary-foreground"
                      : "border-border bg-card"
                  }`}
                >
                  {plan.featured && (
                    <span className="absolute -top-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-gold px-3 py-1 text-xs font-bold text-primary-deep shadow-soft">
                      <Sparkles size={12} /> Most popular
                    </span>
                  )}
                  <h3
                    className={`font-serif text-2xl font-bold ${plan.featured ? "" : "text-foreground"}`}
                  >
                    {plan.name}
                  </h3>
                  <p
                    className={`mt-1 text-sm ${plan.featured ? "text-primary-foreground/80" : "text-muted-foreground"}`}
                  >
                    {plan.tagline}
                  </p>
                  <p className="mt-6 flex items-end gap-1">
                    <span className="font-serif text-4xl font-bold">
                      {price === 0
                        ? "Free"
                        : `₹${price.toLocaleString("en-IN")}`}
                    </span>
                    {price !== 0 && (
                      <span
                        className={`mb-1 text-sm ${plan.featured ? "text-primary-foreground/70" : "text-muted-foreground"}`}
                      >
                        /{yearly ? "yr" : "mo"}
                      </span>
                    )}
                  </p>

                  <ul className="mt-7 space-y-3">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm">
                        <Check
                          size={17}
                          className={`mt-0.5 shrink-0 ${plan.featured ? "text-gold" : "text-primary"}`}
                        />
                        <span
                          className={
                            plan.featured
                              ? "text-primary-foreground/90"
                              : "text-foreground/80"
                          }
                        >
                          {f}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="/"
                    className={`btn-shine mt-8 inline-flex justify-center rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
                      plan.featured
                        ? "bg-gold text-primary-deep"
                        : "bg-primary text-primary-foreground hover:bg-primary-deep"
                    }`}
                  >
                    {price === 0 ? "Get started" : "Choose plan"}
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
}
