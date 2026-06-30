import { jsxs, Fragment, jsx } from "react/jsx-runtime";
import { LifeBuoy, BookOpen, Video, Newspaper, FileText, Code2, ArrowRight } from "lucide-react";
import { P as PageHero } from "./PageHero-D2OsTtzM.js";
import { R as Reveal } from "./Reveal-CNUTxsM3.js";
import "motion/react";
const RESOURCES = [{
  icon: LifeBuoy,
  title: "Help Center",
  desc: "Answers to common questions and account help.",
  tag: "Support"
}, {
  icon: BookOpen,
  title: "Guides",
  desc: "Step-by-step playbooks to grow your boutique.",
  tag: "Learn"
}, {
  icon: Video,
  title: "Video Tutorials",
  desc: "Watch and learn every feature in minutes.",
  tag: "Watch"
}, {
  icon: Newspaper,
  title: "Blog",
  desc: "Fashion business tips, trends and success stories.",
  tag: "Read"
}, {
  icon: FileText,
  title: "Templates",
  desc: "Ready-made invoices, contracts and checklists.",
  tag: "Download"
}, {
  icon: Code2,
  title: "API Docs",
  desc: "Build custom integrations on the Loómiz API.",
  tag: "Developers"
}];
const ARTICLES = [{
  title: "10 ways to get more bookings this season",
  read: "5 min read"
}, {
  title: "Pricing your tailoring services the right way",
  read: "7 min read"
}, {
  title: "Building a brand customers love on Luh Style",
  read: "6 min read"
}];
function Resources() {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(PageHero, { eyebrow: "Resources", title: /* @__PURE__ */ jsxs(Fragment, { children: [
      "Learn, grow &",
      " ",
      /* @__PURE__ */ jsx("span", { className: "text-gradient-green", children: "get support" })
    ] }), subtitle: "Guides, tutorials and tools to help you get the most out of Loómiz." }),
    /* @__PURE__ */ jsx("section", { className: "mx-auto max-w-7xl px-5 pb-16 lg:px-8", children: /* @__PURE__ */ jsx("div", { className: "grid gap-5 sm:grid-cols-2 lg:grid-cols-3", children: RESOURCES.map((r, i) => /* @__PURE__ */ jsx(Reveal, { delay: i % 3 * 0.08, children: /* @__PURE__ */ jsxs("article", { className: "group flex h-full flex-col rounded-3xl border border-border bg-card p-7 shadow-soft transition-all duration-300 hover:-translate-y-2 hover:border-gold/40 hover:shadow-card", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsx("span", { className: "flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110", children: /* @__PURE__ */ jsx(r.icon, { size: 22 }) }),
        /* @__PURE__ */ jsx("span", { className: "rounded-full bg-muted px-2.5 py-1 text-[11px] font-semibold text-muted-foreground", children: r.tag })
      ] }),
      /* @__PURE__ */ jsx("h3", { className: "mt-5 text-lg font-bold text-foreground", children: r.title }),
      /* @__PURE__ */ jsx("p", { className: "mt-2 flex-1 text-sm leading-relaxed text-muted-foreground", children: r.desc }),
      /* @__PURE__ */ jsxs("span", { className: "mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-all group-hover:gap-2.5", children: [
        "Explore ",
        /* @__PURE__ */ jsx(ArrowRight, { size: 15 })
      ] })
    ] }) }, r.title)) }) }),
    /* @__PURE__ */ jsxs("section", { className: "mx-auto max-w-7xl px-5 pb-20 lg:px-8 lg:pb-28", children: [
      /* @__PURE__ */ jsx(Reveal, { children: /* @__PURE__ */ jsx("h2", { className: "font-serif text-2xl font-bold sm:text-3xl", children: "Latest from the blog" }) }),
      /* @__PURE__ */ jsx("div", { className: "mt-8 grid gap-5 lg:grid-cols-3", children: ARTICLES.map((a, i) => /* @__PURE__ */ jsx(Reveal, { delay: i * 0.1, children: /* @__PURE__ */ jsxs("a", { href: "/resources", className: "group block h-full rounded-3xl border border-border bg-cream/40 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/40 hover:bg-card hover:shadow-soft", children: [
        /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold uppercase tracking-wide text-gold", children: a.read }),
        /* @__PURE__ */ jsx("h3", { className: "mt-3 text-lg font-bold leading-snug text-foreground group-hover:text-primary", children: a.title }),
        /* @__PURE__ */ jsxs("span", { className: "mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary", children: [
          "Read article ",
          /* @__PURE__ */ jsx(ArrowRight, { size: 15 })
        ] })
      ] }) }, a.title)) })
    ] })
  ] });
}
export {
  Resources as component
};
