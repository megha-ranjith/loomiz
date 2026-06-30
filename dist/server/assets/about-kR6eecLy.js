import { jsxs, Fragment, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Sparkles, Quote, Target, Eye, Heart, ArrowRight } from "lucide-react";
import { P as PageHero } from "./PageHero-D2OsTtzM.js";
import { R as Reveal } from "./Reveal-CNUTxsM3.js";
import { C as CountUp } from "./CountUp-DcFNFdZt.js";
import { a as aboutAtelier } from "./router-ZD7bgM54.js";
import "react";
import "@tanstack/react-query";
import "@ai-sdk/react";
import "ai";
import "react-markdown";
import "@ai-sdk/openai-compatible";
import "mongodb";
import "nodemailer";
const VALUES = [{
  icon: Target,
  title: "Our Mission",
  desc: "Empower every tailor and boutique with tools once reserved for big brands."
}, {
  icon: Eye,
  title: "Our Vision",
  desc: "A world where craft and creativity reach customers everywhere, effortlessly."
}, {
  icon: Heart,
  title: "Our Values",
  desc: "Craft, community and customer obsession guide every decision we make."
}];
const STATS = [{
  value: 1250,
  suffix: "+",
  label: "Boutiques",
  separator: true
}, {
  value: 25e4,
  suffix: "+",
  label: "Customers",
  separator: true
}, {
  value: 28,
  suffix: "",
  label: "Cities"
}, {
  value: 4.8,
  suffix: "/5",
  label: "Rating",
  decimals: 1
}];
const TEAM = [{
  name: "Aarav Mehta",
  role: "Founder & CEO",
  initials: "AM"
}, {
  name: "Diya Kapoor",
  role: "Head of Product",
  initials: "DK"
}, {
  name: "Kabir Singh",
  role: "Head of Design",
  initials: "KS"
}, {
  name: "Sara Iyer",
  role: "Head of Community",
  initials: "SI"
}];
const JOURNEY = [{
  year: "2021",
  title: "The first stitch",
  desc: "Loómiz began in a single boutique, solving real workflow chaos by hand."
}, {
  year: "2022",
  title: "TailorPro launches",
  desc: "Our management suite goes live and onboards 100 boutiques in months."
}, {
  year: "2023",
  title: "Luh Style is born",
  desc: "Discovery meets management — boutiques start reaching new customers."
}, {
  year: "2024",
  title: "Growing nationwide",
  desc: "1,250+ boutiques across 28 cities now run and grow on Loómiz."
}];
function About() {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(PageHero, { eyebrow: "About Us", title: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Empowering boutiques to",
      " ",
      /* @__PURE__ */ jsx("span", { className: "text-gradient-green", children: "flourish" })
    ] }), subtitle: "We started Loómiz because brilliant tailors deserve brilliant tools. Today we help thousands of boutiques run, sell and grow." }),
    /* @__PURE__ */ jsx("section", { className: "mx-auto max-w-7xl px-5 pb-16 lg:px-8", children: /* @__PURE__ */ jsxs("div", { className: "grid items-center gap-10 lg:grid-cols-2", children: [
      /* @__PURE__ */ jsx(Reveal, { children: /* @__PURE__ */ jsxs(motion.div, { whileHover: {
        scale: 1.01
      }, transition: {
        type: "spring",
        stiffness: 200,
        damping: 20
      }, className: "group relative overflow-hidden rounded-3xl border border-border shadow-card", children: [
        /* @__PURE__ */ jsx("img", { src: aboutAtelier, alt: "A sunlit boutique tailoring atelier with fabric and a dress form", width: 1280, height: 960, loading: "lazy", className: "h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" }),
        /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-primary-deep/40 via-transparent to-transparent" }),
        /* @__PURE__ */ jsxs(motion.div, { animate: {
          y: [0, -8, 0]
        }, transition: {
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }, className: "absolute bottom-5 left-5 rounded-2xl border border-gold/30 bg-card/95 px-5 py-3 shadow-glow backdrop-blur", children: [
          /* @__PURE__ */ jsx("p", { className: "font-serif text-2xl font-bold text-primary", children: /* @__PURE__ */ jsx(CountUp, { to: 5, suffix: "+ yrs" }) }),
          /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground", children: "crafting boutique tools" })
        ] })
      ] }) }),
      /* @__PURE__ */ jsxs(Reveal, { delay: 0.1, children: [
        /* @__PURE__ */ jsxs("p", { className: "flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-gold", children: [
          /* @__PURE__ */ jsx(Sparkles, { size: 13 }),
          " Our story"
        ] }),
        /* @__PURE__ */ jsxs("h2", { className: "mt-3 font-serif text-3xl font-bold sm:text-4xl", children: [
          "Built by people who",
          " ",
          /* @__PURE__ */ jsx("span", { className: "text-gradient-green", children: "love the craft" })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "mt-4 leading-relaxed text-muted-foreground", children: "Loómiz was born inside a real boutique, watching talented tailors juggle notebooks, spreadsheets and missed appointments. We knew their artistry deserved better — so we built the platform we wished existed." }),
        /* @__PURE__ */ jsx("p", { className: "mt-3 leading-relaxed text-muted-foreground", children: "Today, TailorPro and Luh Style work hand in hand to help boutiques manage operations and reach the customers who'll love their work." }),
        /* @__PURE__ */ jsxs("figure", { className: "mt-6 rounded-2xl border border-border bg-card p-5 shadow-soft", children: [
          /* @__PURE__ */ jsx(Quote, { size: 22, className: "text-gold/60" }),
          /* @__PURE__ */ jsx("blockquote", { className: "mt-2 text-sm italic leading-relaxed text-foreground/80", children: '"Great craft should never be held back by clunky tools. That belief is stitched into everything we build."' }),
          /* @__PURE__ */ jsxs("figcaption", { className: "mt-3 text-xs font-semibold text-foreground", children: [
            "Aarav Mehta ·",
            " ",
            /* @__PURE__ */ jsx("span", { className: "text-muted-foreground", children: "Founder & CEO" })
          ] })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "mx-auto max-w-7xl px-5 pb-16 lg:px-8", children: /* @__PURE__ */ jsx("div", { className: "grid gap-5 lg:grid-cols-3", children: VALUES.map((v, i) => /* @__PURE__ */ jsx(Reveal, { delay: i * 0.1, children: /* @__PURE__ */ jsxs("article", { className: "group h-full rounded-3xl border border-border bg-card p-7 shadow-soft transition-all duration-300 hover:-translate-y-2 hover:border-gold/40 hover:shadow-card", children: [
      /* @__PURE__ */ jsx("span", { className: "flex h-12 w-12 items-center justify-center rounded-2xl bg-gold text-primary-deep transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110", children: /* @__PURE__ */ jsx(v.icon, { size: 22 }) }),
      /* @__PURE__ */ jsx("h3", { className: "mt-5 text-lg font-bold text-foreground", children: v.title }),
      /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm leading-relaxed text-muted-foreground", children: v.desc })
    ] }) }, v.title)) }) }),
    /* @__PURE__ */ jsxs("section", { className: "mx-auto max-w-7xl px-5 pb-16 lg:px-8", children: [
      /* @__PURE__ */ jsxs(Reveal, { className: "text-center", children: [
        /* @__PURE__ */ jsx("p", { className: "text-xs font-bold uppercase tracking-[0.2em] text-gold", children: "The journey" }),
        /* @__PURE__ */ jsx("h2", { className: "mt-3 font-serif text-3xl font-bold sm:text-4xl", children: "How we got here" })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "relative mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4", children: JOURNEY.map((j, i) => /* @__PURE__ */ jsx(Reveal, { delay: i * 0.08, children: /* @__PURE__ */ jsxs("article", { className: "group relative h-full overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-2 hover:border-gold/40 hover:shadow-card", children: [
        /* @__PURE__ */ jsx("span", { className: "pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gold/0 blur-2xl transition-colors duration-500 group-hover:bg-gold/20" }),
        /* @__PURE__ */ jsx("span", { className: "font-serif text-3xl font-bold text-gradient-green", children: j.year }),
        /* @__PURE__ */ jsx("h3", { className: "mt-3 text-base font-bold text-foreground", children: j.title }),
        /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm leading-relaxed text-muted-foreground", children: j.desc })
      ] }) }, j.year)) })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "mx-auto max-w-7xl px-5 pb-16 lg:px-8", children: /* @__PURE__ */ jsxs(Reveal, { className: "relative overflow-hidden rounded-3xl bg-primary-deep px-6 py-12 shadow-card", children: [
      /* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gold/15 blur-3xl" }),
      /* @__PURE__ */ jsx("div", { className: "relative grid grid-cols-2 gap-8 md:grid-cols-4", children: STATS.map((s) => /* @__PURE__ */ jsxs("div", { className: "text-center text-primary-foreground", children: [
        /* @__PURE__ */ jsx("p", { className: "font-serif text-3xl font-bold sm:text-4xl", children: /* @__PURE__ */ jsx(CountUp, { to: s.value, suffix: s.suffix, decimals: s.decimals ?? 0, separator: s.separator }) }),
        /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-primary-foreground/75", children: s.label })
      ] }, s.label)) })
    ] }) }),
    /* @__PURE__ */ jsxs("section", { className: "mx-auto max-w-7xl px-5 pb-16 lg:px-8", children: [
      /* @__PURE__ */ jsxs(Reveal, { className: "text-center", children: [
        /* @__PURE__ */ jsxs("p", { className: "flex items-center justify-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-gold", children: [
          /* @__PURE__ */ jsx(Sparkles, { size: 13 }),
          " The team"
        ] }),
        /* @__PURE__ */ jsx("h2", { className: "mt-3 font-serif text-3xl font-bold sm:text-4xl", children: "Meet the makers" })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "mt-12 grid grid-cols-2 gap-5 sm:grid-cols-4", children: TEAM.map((m, i) => /* @__PURE__ */ jsx(Reveal, { delay: i * 0.08, children: /* @__PURE__ */ jsxs("article", { className: "group h-full rounded-3xl border border-border bg-card p-6 text-center shadow-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-card", children: [
        /* @__PURE__ */ jsx("span", { className: "mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground transition-transform duration-300 group-hover:scale-110 group-hover:bg-primary-deep", children: m.initials }),
        /* @__PURE__ */ jsx("h3", { className: "mt-4 text-sm font-bold text-foreground", children: m.name }),
        /* @__PURE__ */ jsx("p", { className: "mt-1 text-xs text-muted-foreground", children: m.role })
      ] }) }, m.name)) })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "mx-auto max-w-7xl px-5 pb-20 lg:px-8 lg:pb-28", children: /* @__PURE__ */ jsxs(Reveal, { className: "relative overflow-hidden rounded-3xl border border-gold/30 bg-accent/40 px-6 py-12 text-center shadow-card", children: [
      /* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute -left-16 -bottom-16 h-56 w-56 rounded-full bg-primary/10 blur-3xl" }),
      /* @__PURE__ */ jsx("h2", { className: "relative font-serif text-2xl font-bold sm:text-3xl", children: "Want to join our story?" }),
      /* @__PURE__ */ jsx("p", { className: "relative mx-auto mt-3 max-w-md text-sm text-muted-foreground", children: "Start running and growing your boutique with Loómiz today." }),
      /* @__PURE__ */ jsxs("div", { className: "relative mt-7 flex flex-wrap justify-center gap-4", children: [
        /* @__PURE__ */ jsxs(Link, { to: "/pricing", className: "btn-shine group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-soft transition-all duration-300 hover:-translate-y-1 hover:bg-primary-deep", children: [
          "Get Started",
          /* @__PURE__ */ jsx(ArrowRight, { size: 16, className: "transition-transform group-hover:translate-x-1" })
        ] }),
        /* @__PURE__ */ jsx(Link, { to: "/resources", className: "inline-flex rounded-full border border-primary/40 bg-card px-7 py-3.5 text-sm font-semibold text-primary transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:bg-primary hover:text-primary-foreground", children: "Explore Resources" })
      ] })
    ] }) })
  ] });
}
export {
  About as component
};
