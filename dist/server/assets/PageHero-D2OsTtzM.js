import { jsxs, jsx } from "react/jsx-runtime";
import { motion } from "motion/react";
function PageHero({ eyebrow, title, subtitle }) {
  return /* @__PURE__ */ jsxs("section", { className: "relative overflow-hidden bg-gradient-to-b from-cream via-background to-background pt-32 pb-14 lg:pt-40 lg:pb-20", children: [
    /* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-gold/15 blur-3xl" }),
    /* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute top-20 right-0 h-96 w-96 rounded-full bg-primary/10 blur-3xl" }),
    /* @__PURE__ */ jsxs("div", { className: "relative mx-auto max-w-3xl px-5 text-center lg:px-8", children: [
      /* @__PURE__ */ jsx(
        motion.span,
        {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5 },
          className: "inline-flex items-center gap-2 rounded-full bg-gold-soft/40 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.15em] text-accent-foreground ring-1 ring-gold/30",
          children: eyebrow
        }
      ),
      /* @__PURE__ */ jsx(
        motion.h1,
        {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay: 0.05 },
          className: "mt-6 font-serif text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl",
          children: title
        }
      ),
      /* @__PURE__ */ jsx(
        motion.p,
        {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay: 0.15 },
          className: "mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted-foreground",
          children: subtitle
        }
      )
    ] })
  ] });
}
export {
  PageHero as P
};
