import { jsxs, Fragment, jsx } from "react/jsx-runtime";
import { useState } from "react";
import { Sparkles, Check } from "lucide-react";
import { P as PageHero } from "./PageHero-D2OsTtzM.js";
import { R as Reveal } from "./Reveal-CNUTxsM3.js";
import "motion/react";
const PLANS = [{
  name: "Starter",
  monthly: 0,
  yearly: 0,
  tagline: "For new boutiques finding their feet.",
  features: ["Up to 50 orders / mo", "Basic dashboard", "1 staff account", "Luh Style profile", "Community support"],
  featured: false
}, {
  name: "Growth",
  monthly: 999,
  yearly: 9990,
  tagline: "For growing boutiques that want more.",
  features: ["Unlimited orders", "Bookings & calendar", "5 staff accounts", "Analytics & reports", "Priority support", "Featured on Luh Style"],
  featured: true
}, {
  name: "Atelier",
  monthly: 2499,
  yearly: 24990,
  tagline: "For established ateliers at scale.",
  features: ["Everything in Growth", "Unlimited staff", "Advanced analytics", "Dedicated manager", "Custom branding", "API access"],
  featured: false
}];
function Pricing() {
  const [yearly, setYearly] = useState(false);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(PageHero, { eyebrow: "Pricing", title: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Plans that grow",
      " ",
      /* @__PURE__ */ jsx("span", { className: "text-gradient-green", children: "with you" })
    ] }), subtitle: "Start free, upgrade when you're ready. No hidden fees, cancel anytime." }),
    /* @__PURE__ */ jsxs("section", { className: "mx-auto max-w-7xl px-5 pb-20 lg:px-8 lg:pb-28", children: [
      /* @__PURE__ */ jsxs(Reveal, { className: "mb-12 flex items-center justify-center gap-3", children: [
        /* @__PURE__ */ jsx("span", { className: `text-sm font-medium ${!yearly ? "text-foreground" : "text-muted-foreground"}`, children: "Monthly" }),
        /* @__PURE__ */ jsx("button", { onClick: () => setYearly((v) => !v), role: "switch", "aria-checked": yearly, "aria-label": "Toggle yearly billing", className: `relative h-7 w-12 rounded-full transition-colors ${yearly ? "bg-primary" : "bg-border"}`, children: /* @__PURE__ */ jsx("span", { className: `absolute top-1 h-5 w-5 rounded-full bg-card shadow-soft transition-all ${yearly ? "left-6" : "left-1"}` }) }),
        /* @__PURE__ */ jsx("span", { className: `text-sm font-medium ${yearly ? "text-foreground" : "text-muted-foreground"}`, children: "Yearly" }),
        /* @__PURE__ */ jsx("span", { className: "rounded-full bg-gold-soft/40 px-2.5 py-1 text-xs font-bold text-accent-foreground", children: "Save 2 months" })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "grid gap-6 lg:grid-cols-3", children: PLANS.map((plan, i) => {
        const price = yearly ? plan.yearly : plan.monthly;
        return /* @__PURE__ */ jsx(Reveal, { delay: i * 0.1, children: /* @__PURE__ */ jsxs("article", { className: `relative flex h-full flex-col rounded-3xl border p-8 shadow-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-card ${plan.featured ? "border-gold/50 bg-gradient-to-br from-primary to-primary-deep text-primary-foreground" : "border-border bg-card"}`, children: [
          plan.featured && /* @__PURE__ */ jsxs("span", { className: "absolute -top-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-gold px-3 py-1 text-xs font-bold text-primary-deep shadow-soft", children: [
            /* @__PURE__ */ jsx(Sparkles, { size: 12 }),
            " Most popular"
          ] }),
          /* @__PURE__ */ jsx("h3", { className: `font-serif text-2xl font-bold ${plan.featured ? "" : "text-foreground"}`, children: plan.name }),
          /* @__PURE__ */ jsx("p", { className: `mt-1 text-sm ${plan.featured ? "text-primary-foreground/80" : "text-muted-foreground"}`, children: plan.tagline }),
          /* @__PURE__ */ jsxs("p", { className: "mt-6 flex items-end gap-1", children: [
            /* @__PURE__ */ jsx("span", { className: "font-serif text-4xl font-bold", children: price === 0 ? "Free" : `₹${price.toLocaleString("en-IN")}` }),
            price !== 0 && /* @__PURE__ */ jsxs("span", { className: `mb-1 text-sm ${plan.featured ? "text-primary-foreground/70" : "text-muted-foreground"}`, children: [
              "/",
              yearly ? "yr" : "mo"
            ] })
          ] }),
          /* @__PURE__ */ jsx("ul", { className: "mt-7 space-y-3", children: plan.features.map((f) => /* @__PURE__ */ jsxs("li", { className: "flex items-start gap-2.5 text-sm", children: [
            /* @__PURE__ */ jsx(Check, { size: 17, className: `mt-0.5 shrink-0 ${plan.featured ? "text-gold" : "text-primary"}` }),
            /* @__PURE__ */ jsx("span", { className: plan.featured ? "text-primary-foreground/90" : "text-foreground/80", children: f })
          ] }, f)) }),
          /* @__PURE__ */ jsx("a", { href: "/", className: `btn-shine mt-8 inline-flex justify-center rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 ${plan.featured ? "bg-gold text-primary-deep" : "bg-primary text-primary-foreground hover:bg-primary-deep"}`, children: price === 0 ? "Get started" : "Choose plan" })
        ] }) }, plan.name);
      }) })
    ] })
  ] });
}
export {
  Pricing as component
};
