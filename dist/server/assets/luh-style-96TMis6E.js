import { jsxs, Fragment, jsx } from "react/jsx-runtime";
import { Compass, Play, Users, Heart, Sparkles, TrendingUp } from "lucide-react";
import { P as PageHero } from "./PageHero-D2OsTtzM.js";
import { R as Reveal } from "./Reveal-Bdro7Ng4.js";
import "motion/react";
const FEATURES = [{
  icon: Compass,
  title: "Trend Discovery",
  desc: "Surface the latest outfits, fabrics and styles tailored to your taste."
}, {
  icon: Play,
  title: "Style Reels",
  desc: "Short, scroll-stopping videos that showcase your collections."
}, {
  icon: Users,
  title: "Designers Near You",
  desc: "Find and follow boutiques and tailors in your city."
}, {
  icon: Heart,
  title: "Save & Collections",
  desc: "Bookmark looks you love and build mood boards."
}, {
  icon: Sparkles,
  title: "Personalised Feed",
  desc: "A For You feed that learns what your customers adore."
}, {
  icon: TrendingUp,
  title: "Trending Boutiques",
  desc: "Get discovered as a rising brand in your community."
}];
function LuhStyle() {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(PageHero, { eyebrow: "Luh Style", title: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Where fashion is ",
      /* @__PURE__ */ jsx("span", { className: "text-gradient-green", children: "discovered" })
    ] }), subtitle: "A social home for style — explore trends, reels and boutiques near you, and turn followers into loyal customers." }),
    /* @__PURE__ */ jsxs("section", { className: "mx-auto max-w-7xl px-5 pb-20 lg:px-8 lg:pb-28", children: [
      /* @__PURE__ */ jsx("div", { className: "grid gap-5 sm:grid-cols-2 lg:grid-cols-3", children: FEATURES.map((f, i) => /* @__PURE__ */ jsx(Reveal, { delay: i % 3 * 0.08, children: /* @__PURE__ */ jsxs("article", { className: "group h-full rounded-3xl border border-border bg-card p-7 shadow-soft transition-all duration-300 hover:-translate-y-2 hover:border-gold/40 hover:shadow-card", children: [
        /* @__PURE__ */ jsx("span", { className: "flex h-12 w-12 items-center justify-center rounded-2xl bg-gold text-primary-deep transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110", children: /* @__PURE__ */ jsx(f.icon, { size: 22 }) }),
        /* @__PURE__ */ jsx("h3", { className: "mt-5 text-lg font-bold text-foreground", children: f.title }),
        /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm leading-relaxed text-muted-foreground", children: f.desc })
      ] }) }, f.title)) }),
      /* @__PURE__ */ jsxs(Reveal, { className: "mt-16 overflow-hidden rounded-3xl border border-gold/30 bg-gradient-to-br from-primary to-primary-deep px-8 py-12 text-center text-primary-foreground shadow-card", children: [
        /* @__PURE__ */ jsx("h2", { className: "font-serif text-3xl font-bold sm:text-4xl", children: "Get your boutique discovered" }),
        /* @__PURE__ */ jsx("p", { className: "mx-auto mt-3 max-w-md text-primary-foreground/80", children: "Join Luh Style and put your collections in front of thousands of fashion lovers." }),
        /* @__PURE__ */ jsx("a", { href: "/pricing", className: "btn-shine mt-7 inline-flex rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-primary-deep transition-all duration-300 hover:-translate-y-1", children: "Start free" })
      ] })
    ] })
  ] });
}
export {
  LuhStyle as component
};
