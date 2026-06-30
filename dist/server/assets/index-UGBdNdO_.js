import { jsxs, jsx, Fragment } from "react/jsx-runtime";
import { motion } from "motion/react";
import { ArrowRight, Sparkles, Store, ShieldCheck, Heart, MessageCircle, Calendar, TrendingUp, Briefcase, Compass, MessageSquare, ShoppingBag, CalendarCheck, PieChart, Smile, Users, Star, Shirt, Search, Scissors, LineChart, Play, Clock, Eye, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { R as Reveal } from "./Reveal-CNUTxsM3.js";
import { C as CountUp } from "./CountUp-DcFNFdZt.js";
import { useState, useCallback, useEffect } from "react";
import useEmblaCarousel from "embla-carousel-react";
const heroModel = "/assets/hero-model-Bcgo2Tt1.jpg";
const badges = [
  { icon: Sparkles, label: "All-in-One Platform" },
  { icon: Store, label: "Trusted by 1000+ Boutiques" },
  { icon: ShieldCheck, label: "Secure & Reliable" }
];
function Hero() {
  return /* @__PURE__ */ jsxs(
    "section",
    {
      id: "top",
      className: "relative overflow-hidden bg-[#fffbf4] pt-32 pb-20 lg:pt-40",
      children: [
        /* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-gold/15 blur-3xl" }),
        /* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute top-40 right-0 h-96 w-96 rounded-full bg-gold/10 blur-3xl" }),
        /* @__PURE__ */ jsxs("div", { className: "relative mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:px-8", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx(
              motion.span,
              {
                initial: { opacity: 0, y: 16 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.5 },
                className: "inline-flex items-center gap-2 rounded-full bg-gold-soft/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-accent-foreground ring-1 ring-gold/30",
                children: "TailorPro · Luh Style"
              }
            ),
            /* @__PURE__ */ jsxs(
              motion.h1,
              {
                initial: { opacity: 0, y: 24 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.7, delay: 0.05 },
                className: "mt-6 font-serif text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl text-[#073f33]",
                children: [
                  "One Platform to ",
                  /* @__PURE__ */ jsx("br", {}),
                  /* @__PURE__ */ jsx("span", { className: "text-gold", children: "Run, Sell & Grow" }),
                  " ",
                  /* @__PURE__ */ jsx("br", {}),
                  "Your Tailoring Business"
                ]
              }
            ),
            /* @__PURE__ */ jsx(
              motion.p,
              {
                initial: { opacity: 0, y: 24 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.7, delay: 0.15 },
                className: "mt-6 max-w-md text-base leading-relaxed text-charcoal",
                children: "TailorPro combines powerful business management with Luh Style's fashion discovery and social experience — helping you manage operations and attract more customers."
              }
            ),
            /* @__PURE__ */ jsx(
              motion.div,
              {
                initial: { opacity: 0, y: 24 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.7, delay: 0.25 },
                className: "mt-8 flex flex-wrap items-center gap-4",
                children: /* @__PURE__ */ jsxs(
                  "a",
                  {
                    href: "#features",
                    className: "btn-shine group inline-flex items-center gap-2 rounded-lg bg-[#073f33] px-6 py-4 text-sm font-bold text-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:bg-[#052e25] hover:shadow-card",
                    children: [
                      "Explore Products",
                      " ",
                      /* @__PURE__ */ jsx(
                        ArrowRight,
                        {
                          size: 17,
                          className: "transition-transform group-hover:translate-x-1"
                        }
                      )
                    ]
                  }
                )
              }
            ),
            /* @__PURE__ */ jsx(
              motion.div,
              {
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                transition: { duration: 0.7, delay: 0.4 },
                className: "mt-10 flex flex-wrap gap-x-7 gap-y-3",
                children: badges.map((b) => /* @__PURE__ */ jsxs(
                  "div",
                  {
                    className: "flex items-center gap-2 text-sm text-charcoal",
                    children: [
                      /* @__PURE__ */ jsx(b.icon, { size: 16, className: "text-gold" }),
                      b.label
                    ]
                  },
                  b.label
                ))
              }
            )
          ] }),
          /* @__PURE__ */ jsxs(
            motion.div,
            {
              initial: { opacity: 0, scale: 0.9, y: 30 },
              animate: { opacity: 1, scale: 1, y: 0 },
              transition: { duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] },
              className: "relative mx-auto h-[480px] w-full max-w-md lg:h-[520px]",
              children: [
                /* @__PURE__ */ jsxs("div", { className: "animate-float-slow absolute left-0 top-6 w-[62%] rounded-2xl border border-border bg-card p-4 shadow-card", children: [
                  /* @__PURE__ */ jsx("p", { className: "font-serif text-base font-bold text-primary", children: "TailorPro" }),
                  /* @__PURE__ */ jsx("p", { className: "text-[11px] text-muted-foreground", children: "Manage your boutique" }),
                  /* @__PURE__ */ jsxs("div", { className: "mt-3 rounded-lg bg-muted/70 p-3", children: [
                    /* @__PURE__ */ jsx("p", { className: "text-[11px] font-semibold text-foreground/70", children: "Dashboard" }),
                    /* @__PURE__ */ jsxs("div", { className: "mt-2 grid grid-cols-2 gap-2", children: [
                      /* @__PURE__ */ jsxs("div", { className: "rounded-md bg-card p-2 shadow-soft", children: [
                        /* @__PURE__ */ jsx("p", { className: "text-[9px] text-muted-foreground", children: "Total Orders" }),
                        /* @__PURE__ */ jsx("p", { className: "text-sm font-bold text-foreground", children: "128" })
                      ] }),
                      /* @__PURE__ */ jsxs("div", { className: "rounded-md bg-card p-2 shadow-soft", children: [
                        /* @__PURE__ */ jsx("p", { className: "text-[9px] text-muted-foreground", children: "Revenue" }),
                        /* @__PURE__ */ jsx("p", { className: "text-sm font-bold text-primary", children: "₹1,24,680" })
                      ] })
                    ] }),
                    /* @__PURE__ */ jsx("p", { className: "mt-3 text-[10px] font-semibold text-foreground/70", children: "Upcoming Appointments" }),
                    [
                      ["10:00 AM", "Blouse Fitting"],
                      ["11:30 AM", "Lehenga Trial"],
                      ["02:00 PM", "Suit Alteration"]
                    ].map(([time, task]) => /* @__PURE__ */ jsxs("div", { className: "mt-1.5 flex items-center gap-2", children: [
                      /* @__PURE__ */ jsx("span", { className: "text-[9px] font-medium text-gold", children: time }),
                      /* @__PURE__ */ jsx("span", { className: "text-[10px] text-foreground/80", children: task })
                    ] }, task))
                  ] })
                ] }),
                /* @__PURE__ */ jsxs(
                  "div",
                  {
                    className: "animate-float-soft absolute right-0 top-0 w-[58%] overflow-hidden rounded-2xl border border-border bg-card shadow-card",
                    style: { animationDelay: "0.8s" },
                    children: [
                      /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between px-3 pt-3", children: [
                        /* @__PURE__ */ jsxs("div", { children: [
                          /* @__PURE__ */ jsx("p", { className: "font-serif text-sm font-bold text-primary", children: "Luh Style" }),
                          /* @__PURE__ */ jsx("p", { className: "text-[10px] text-muted-foreground", children: "Showcase & connect" })
                        ] }),
                        /* @__PURE__ */ jsx("span", { className: "flex h-6 w-6 items-center justify-center rounded-full bg-gold/15", children: /* @__PURE__ */ jsx(Heart, { size: 12, className: "text-gold" }) })
                      ] }),
                      /* @__PURE__ */ jsxs("div", { className: "mt-2 flex gap-3 px-3 text-[10px] font-medium text-muted-foreground", children: [
                        /* @__PURE__ */ jsx("span", { className: "text-primary", children: "For You" }),
                        /* @__PURE__ */ jsx("span", { children: "Following" }),
                        /* @__PURE__ */ jsx("span", { children: "Trending" })
                      ] }),
                      /* @__PURE__ */ jsxs("div", { className: "relative mt-2", children: [
                        /* @__PURE__ */ jsx(
                          "img",
                          {
                            src: heroModel,
                            alt: "Boutique fashion model in an embroidered saree",
                            width: 640,
                            height: 896,
                            className: "h-56 w-full object-cover object-top"
                          }
                        ),
                        /* @__PURE__ */ jsxs("div", { className: "absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent p-3", children: [
                          /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold text-white", children: "Minimal Elegance ✨" }),
                          /* @__PURE__ */ jsxs("div", { className: "mt-1 flex items-center gap-3 text-[10px] text-white/90", children: [
                            /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1", children: [
                              /* @__PURE__ */ jsx(Heart, { size: 11 }),
                              " 1.2K"
                            ] }),
                            /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1", children: [
                              /* @__PURE__ */ jsx(MessageCircle, { size: 11 }),
                              " 96"
                            ] })
                          ] })
                        ] })
                      ] })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxs(
                  motion.div,
                  {
                    className: "absolute -bottom-2 left-[42%] flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2 shadow-glow",
                    animate: { y: [0, -8, 0] },
                    transition: { duration: 3.5, repeat: Infinity, ease: "easeInOut" },
                    children: [
                      /* @__PURE__ */ jsx("span", { className: "flex h-7 w-7 items-center justify-center rounded-full bg-gold/15", children: /* @__PURE__ */ jsx(Calendar, { size: 14, className: "text-gold" }) }),
                      /* @__PURE__ */ jsx("span", { className: "text-[11px] font-semibold text-foreground", children: "Booked!" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxs(
                  motion.div,
                  {
                    className: "absolute right-6 top-1/2 flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2 shadow-soft",
                    animate: { y: [0, 9, 0] },
                    transition: {
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 1
                    },
                    children: [
                      /* @__PURE__ */ jsx(TrendingUp, { size: 14, className: "text-primary" }),
                      /* @__PURE__ */ jsx("span", { className: "text-[11px] font-semibold text-foreground", children: "+38% sales" })
                    ]
                  }
                )
              ]
            }
          )
        ] })
      ]
    }
  );
}
const FEATURES = [
  {
    icon: Briefcase,
    title: "Business Management",
    desc: "Manage orders, customers, staff, payments, calendar and more — all from one beautiful dashboard built for boutiques.",
    cta: "Explore TailorPro",
    to: "/pricing",
    tone: "green",
    highlights: [
      "Orders & invoicing",
      "Staff & payroll",
      "Smart calendar",
      "Secure payments"
    ]
  },
  {
    icon: Compass,
    title: "Fashion Discovery",
    desc: "Explore trends, outfits, reels, designers and boutiques near you.",
    cta: "Explore Luh Style",
    to: "/luh-style",
    tone: "gold"
  },
  {
    icon: MessageSquare,
    title: "Connect & Engage",
    desc: "Chat with customers, share updates, and build strong relationships.",
    cta: "Learn More",
    to: "/resources",
    tone: "green"
  },
  {
    icon: ShoppingBag,
    title: "Grow Your Brand",
    desc: "Build your online presence, showcase collections and attract more customers.",
    cta: "Get Started",
    to: "/pricing",
    tone: "gold"
  },
  {
    icon: CalendarCheck,
    title: "Appointments & Bookings",
    desc: "Let customers book fittings and consultations with ease.",
    cta: "Learn More",
    to: "/resources",
    tone: "green"
  },
  {
    icon: PieChart,
    title: "Analytics & Reports",
    desc: "Track performance, revenue, and customer insights to grow faster.",
    cta: "Learn More",
    to: "/resources",
    tone: "gold"
  }
];
function Features() {
  return /* @__PURE__ */ jsxs(
    "section",
    {
      id: "features",
      className: "relative overflow-hidden bg-[#fffbf4] py-20 lg:py-28",
      children: [
        /* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute left-1/2 top-0 -z-10 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-gold/10 blur-3xl" }),
        /* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute -bottom-24 right-0 -z-10 h-80 w-80 rounded-full bg-gold/10 blur-3xl" }),
        /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-5 lg:px-8", children: [
          /* @__PURE__ */ jsxs(Reveal, { className: "mx-auto max-w-2xl text-center", children: [
            /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-2 rounded-full bg-[#f4ead8] px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-gold", children: [
              /* @__PURE__ */ jsx(Sparkles, { size: 13, className: "text-gold" }),
              " One platform · zero juggling"
            ] }),
            /* @__PURE__ */ jsxs("h2", { className: "mt-5 font-serif text-3xl font-bold sm:text-4xl lg:text-5xl text-[#073f33]", children: [
              "Everything you need,",
              " ",
              /* @__PURE__ */ jsx("span", { className: "text-gold", children: "beautifully connected" })
            ] }),
            /* @__PURE__ */ jsx("p", { className: "mt-4 text-charcoal", children: "From business management to customer discovery — Loómiz brings every tool your boutique needs into a single, elegant workspace." })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "mt-14 grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-3", children: FEATURES.map((f, i) => {
            const featured = i === 0;
            return /* @__PURE__ */ jsx(
              Reveal,
              {
                delay: i % 3 * 0.08,
                className: featured ? "sm:col-span-2 lg:col-span-2 lg:row-span-2" : "",
                children: /* @__PURE__ */ jsxs(
                  Link,
                  {
                    to: f.to,
                    className: `group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-7 transition-all duration-500 hover:-translate-y-2 ${featured ? "bg-gradient-to-br from-[#073f33] via-[#073f33] to-[#052e25] text-white shadow-card" : "border border-line bg-white/90 shadow-soft hover:border-gold/50 hover:shadow-card"}`,
                    children: [
                      /* @__PURE__ */ jsx("span", { className: "pointer-events-none absolute inset-0 rounded-3xl opacity-0 ring-1 ring-inset ring-gold/40 transition-opacity duration-500 group-hover:opacity-100" }),
                      /* @__PURE__ */ jsx(
                        "span",
                        {
                          className: `pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full blur-3xl transition-all duration-700 group-hover:scale-125 ${featured ? "bg-gold/30" : "bg-gold/0 group-hover:bg-gold/20"}`
                        }
                      ),
                      /* @__PURE__ */ jsx(
                        "span",
                        {
                          className: `absolute right-6 top-6 font-serif text-5xl font-bold leading-none transition-all duration-500 group-hover:scale-110 ${featured ? "text-white/10" : "text-ink/[0.04]"}`,
                          children: String(i + 1).padStart(2, "0")
                        }
                      ),
                      /* @__PURE__ */ jsxs("div", { className: "relative", children: [
                        /* @__PURE__ */ jsx(
                          "span",
                          {
                            className: `flex items-center justify-center rounded-2xl shadow-soft transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 ${featured ? "h-16 w-16" : "h-12 w-12"} ${featured ? "bg-white/15 text-gold" : f.tone === "green" ? "bg-[#073f33]/10 text-[#073f33]" : "bg-[#f4ead8] text-gold"}`,
                            children: /* @__PURE__ */ jsx(f.icon, { size: featured ? 30 : 22 })
                          }
                        ),
                        /* @__PURE__ */ jsx(
                          "h3",
                          {
                            className: `mt-5 font-bold ${featured ? "font-serif text-2xl sm:text-3xl" : "text-lg text-ink"}`,
                            children: f.title
                          }
                        ),
                        /* @__PURE__ */ jsx(
                          "p",
                          {
                            className: `mt-2 text-sm leading-relaxed ${featured ? "max-w-md text-white/80" : "text-charcoal"}`,
                            children: f.desc
                          }
                        ),
                        f.highlights && /* @__PURE__ */ jsx("ul", { className: "mt-6 grid max-w-md grid-cols-2 gap-2.5", children: f.highlights.map((h) => /* @__PURE__ */ jsxs(
                          "li",
                          {
                            className: "flex items-center gap-2 rounded-xl bg-white/15 px-3 py-2 text-xs font-medium text-white/90 backdrop-blur transition-colors hover:bg-white/20",
                            children: [
                              /* @__PURE__ */ jsx("span", { className: "h-1.5 w-1.5 shrink-0 rounded-full bg-gold" }),
                              h
                            ]
                          },
                          h
                        )) })
                      ] }),
                      /* @__PURE__ */ jsxs(
                        "span",
                        {
                          className: `relative mt-6 inline-flex items-center gap-1.5 text-sm font-semibold transition-all group-hover:gap-3 ${featured ? "text-gold" : "text-[#073f33]"}`,
                          children: [
                            f.cta,
                            /* @__PURE__ */ jsx(
                              ArrowRight,
                              {
                                size: 15,
                                className: "transition-transform group-hover:translate-x-0.5"
                              }
                            )
                          ]
                        }
                      )
                    ]
                  }
                )
              },
              f.title
            );
          }) })
        ] })
      ]
    }
  );
}
const STATS = [
  {
    icon: Smile,
    value: 1250,
    suffix: "+",
    label: "Happy Boutiques",
    separator: true
  },
  { icon: ShoppingBag, value: 85, suffix: "K+", label: "Orders Managed" },
  {
    icon: Users,
    value: 25e4,
    suffix: "+",
    label: "Customers Connected",
    separator: true
  },
  {
    icon: Star,
    value: 4.8,
    suffix: "/5",
    label: "Average Rating",
    decimals: 1
  }
];
function Stats() {
  return /* @__PURE__ */ jsx("section", { id: "stats", className: "mx-auto max-w-7xl px-5 lg:px-8", children: /* @__PURE__ */ jsxs(Reveal, { className: "relative overflow-hidden rounded-3xl bg-[#073f33] px-6 py-12 shadow-card", children: [
    /* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gold/15 blur-3xl" }),
    /* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute -bottom-20 left-10 h-56 w-56 rounded-full bg-[#073f33]/60 blur-3xl" }),
    /* @__PURE__ */ jsx("div", { className: "relative grid grid-cols-2 gap-8 md:grid-cols-4", children: STATS.map((s) => /* @__PURE__ */ jsxs("div", { className: "text-center text-white", children: [
      /* @__PURE__ */ jsx(s.icon, { size: 28, className: "mx-auto text-gold" }),
      /* @__PURE__ */ jsx("p", { className: "mt-3 font-serif text-3xl font-bold sm:text-4xl", children: /* @__PURE__ */ jsx(
        CountUp,
        {
          to: s.value,
          suffix: s.suffix,
          decimals: s.decimals ?? 0,
          separator: s.separator
        }
      ) }),
      /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-white/75", children: s.label })
    ] }, s.label)) })
  ] }) });
}
const ctaImage = "/assets/cta-atelier-BymYQpRy.jpg";
const STEPS = [
  {
    icon: Shirt,
    title: "Create Your Boutique",
    desc: "Set up your boutique profile and add your services."
  },
  {
    icon: Search,
    title: "Get Discovered",
    desc: "Customers find you on Luh Style."
  },
  {
    icon: MessageCircle,
    title: "Connect & Book",
    desc: "Chat, book appointments or place orders."
  },
  {
    icon: Scissors,
    title: "Deliver Quality",
    desc: "Manage orders and deliver perfect tailoring."
  },
  {
    icon: LineChart,
    title: "Grow & Earn",
    desc: "Track growth, revenue and build loyal customers."
  }
];
const YOUTUBE_ID = "scDAfBpcWFc";
function VideoShowcase() {
  const [playing, setPlaying] = useState(false);
  return /* @__PURE__ */ jsx(Reveal, { className: "mx-auto mt-12 max-w-4xl", children: /* @__PURE__ */ jsxs("div", { className: "group relative rounded-[2rem] border border-gold/30 bg-gradient-to-br from-primary to-primary-deep p-2.5 shadow-glow sm:p-3", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1.5 px-3 pb-2.5 pt-1", children: [
      /* @__PURE__ */ jsx("span", { className: "h-2.5 w-2.5 rounded-full bg-destructive/70" }),
      /* @__PURE__ */ jsx("span", { className: "h-2.5 w-2.5 rounded-full bg-gold" }),
      /* @__PURE__ */ jsx("span", { className: "h-2.5 w-2.5 rounded-full bg-primary-foreground/40" }),
      /* @__PURE__ */ jsx("span", { className: "ml-3 rounded-full bg-primary-foreground/10 px-3 py-0.5 text-[10px] font-medium text-primary-foreground/70", children: "loomiz.app/how-it-works" })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "relative aspect-video w-full overflow-hidden rounded-[1.4rem] bg-black", children: playing ? /* @__PURE__ */ jsx(
      "iframe",
      {
        className: "absolute inset-0 h-full w-full",
        src: `https://www.youtube-nocookie.com/embed/${YOUTUBE_ID}?autoplay=1&rel=0`,
        title: "Loómiz product walkthrough",
        allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
        allowFullScreen: true
      }
    ) : /* @__PURE__ */ jsxs(
      "button",
      {
        onClick: () => setPlaying(true),
        "aria-label": "Play walkthrough video",
        className: "absolute inset-0 h-full w-full",
        children: [
          /* @__PURE__ */ jsx(
            "img",
            {
              src: ctaImage,
              alt: "Watch the Loómiz product walkthrough",
              className: "h-full w-full object-cover transition-transform duration-700 group-hover:scale-105",
              loading: "lazy"
            }
          ),
          /* @__PURE__ */ jsx("span", { className: "absolute inset-0 bg-gradient-to-t from-primary-deep/70 via-transparent to-transparent" }),
          /* @__PURE__ */ jsxs(
            motion.span,
            {
              className: "absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gold text-primary-deep shadow-glow",
              animate: { scale: [1, 1.08, 1] },
              transition: {
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              },
              children: [
                /* @__PURE__ */ jsx("span", { className: "absolute inset-0 animate-ping rounded-full bg-gold/40" }),
                /* @__PURE__ */ jsx(Play, { size: 28, className: "relative ml-1 fill-current" })
              ]
            }
          ),
          /* @__PURE__ */ jsxs("span", { className: "absolute bottom-4 left-4 right-4 flex flex-wrap items-center gap-3 text-left", children: [
            /* @__PURE__ */ jsx("span", { className: "rounded-full bg-background/90 px-3 py-1.5 text-xs font-bold text-foreground shadow-soft", children: "▶ Watch the 2-min demo" }),
            /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1.5 rounded-full bg-background/20 px-3 py-1.5 text-xs font-medium text-primary-foreground backdrop-blur", children: [
              /* @__PURE__ */ jsx(Clock, { size: 12 }),
              " 2:14"
            ] }),
            /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1.5 rounded-full bg-background/20 px-3 py-1.5 text-xs font-medium text-primary-foreground backdrop-blur", children: [
              /* @__PURE__ */ jsx(Eye, { size: 12 }),
              " 48K views"
            ] })
          ] })
        ]
      }
    ) })
  ] }) });
}
function HowItWorks() {
  return /* @__PURE__ */ jsxs("section", { id: "how", className: "mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28", children: [
    /* @__PURE__ */ jsxs(Reveal, { className: "text-center", children: [
      /* @__PURE__ */ jsx("p", { className: "text-xs font-bold uppercase tracking-[0.2em] text-gold", children: "How it works" }),
      /* @__PURE__ */ jsx("h2", { className: "mt-3 font-serif text-3xl font-bold sm:text-4xl lg:text-5xl text-[#073f33]", children: "See Loómiz in action" }),
      /* @__PURE__ */ jsx("p", { className: "mx-auto mt-4 max-w-xl text-charcoal", children: "Watch a quick walkthrough, then follow five simple steps to grow your boutique." })
    ] }),
    /* @__PURE__ */ jsx(VideoShowcase, {}),
    /* @__PURE__ */ jsxs("div", { className: "relative mt-20 grid grid-cols-2 gap-y-12 sm:grid-cols-3 lg:grid-cols-5", children: [
      /* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute left-0 right-0 top-9 hidden h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent lg:block" }),
      STEPS.map((s, i) => /* @__PURE__ */ jsxs(
        Reveal,
        {
          delay: i * 0.12,
          className: "relative flex flex-col items-center text-center",
          children: [
            /* @__PURE__ */ jsxs("div", { className: "group relative flex h-18 w-18 items-center justify-center rounded-full border border-gold/30 bg-white/90 p-5 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-gold hover:shadow-glow", children: [
              /* @__PURE__ */ jsx(
                s.icon,
                {
                  size: 26,
                  className: "text-gold transition-transform duration-300 group-hover:scale-110"
                }
              ),
              /* @__PURE__ */ jsx("span", { className: "absolute -bottom-3 flex h-6 w-6 items-center justify-center rounded-full bg-[#073f33] text-xs font-bold text-white shadow-soft", children: i + 1 })
            ] }),
            /* @__PURE__ */ jsx("h3", { className: "mt-6 text-sm font-bold text-ink", children: s.title }),
            /* @__PURE__ */ jsx("p", { className: "mt-2 max-w-[12rem] text-xs leading-relaxed text-charcoal", children: s.desc })
          ]
        },
        s.title
      ))
    ] })
  ] });
}
const TESTIMONIALS = [
  {
    quote: "TailorPro has simplified our daily operations. Managing orders and staff has never been easier!",
    name: "Anjali Reddy",
    role: "Label Ananya, Bangalore",
    initials: "AR"
  },
  {
    quote: "Luh Style helped us reach thousands of new customers. Our brand visibility has grown so much!",
    name: "Rohit Shetty",
    role: "The Designer's Loft, Bangalore",
    initials: "RS"
  },
  {
    quote: "From bookings to payments, everything is in one place. Highly recommended for every boutique.",
    name: "Meera Nair",
    role: "Ethnic Studio, Mumbai",
    initials: "MN"
  },
  {
    quote: "The analytics gave us clarity we never had. We doubled our repeat customers in six months.",
    name: "Priya Sharma",
    role: "Stitch & Story, Delhi",
    initials: "PS"
  },
  {
    quote: "Appointment booking cut our no-shows in half. Customers love the reminders and easy rescheduling.",
    name: "Karan Malhotra",
    role: "Bespoke Threads, Pune",
    initials: "KM"
  },
  {
    quote: "We showcase every new collection on Luh Style and watch enquiries roll in the same day.",
    name: "Fatima Khan",
    role: "Zariya Couture, Hyderabad",
    initials: "FK"
  },
  {
    quote: "The chat feature keeps every customer conversation in one place. Nothing slips through anymore.",
    name: "Vivek Menon",
    role: "Tailor's Mark, Kochi",
    initials: "VM"
  },
  {
    quote: "Onboarding was effortless and the support team is wonderful. Loómiz truly understands boutiques.",
    name: "Sneha Patil",
    role: "Drape & Co, Nagpur",
    initials: "SP"
  }
];
function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });
  const [selected, setSelected] = useState(0);
  const scrollTo = useCallback(
    (i) => emblaApi?.scrollTo(i),
    [emblaApi]
  );
  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    const id = setInterval(() => emblaApi.scrollNext(), 5e3);
    return () => {
      clearInterval(id);
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);
  return /* @__PURE__ */ jsxs(
    "section",
    {
      id: "testimonials",
      className: "mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28",
      children: [
        /* @__PURE__ */ jsxs(Reveal, { className: "text-center", children: [
          /* @__PURE__ */ jsx("p", { className: "text-xs font-bold uppercase tracking-[0.2em] text-gold", children: "What our partners say" }),
          /* @__PURE__ */ jsx("h2", { className: "mt-3 font-serif text-3xl font-bold sm:text-4xl text-[#073f33]", children: "Trusted by boutique owners like you" })
        ] }),
        /* @__PURE__ */ jsxs(Reveal, { delay: 0.1, className: "relative mt-14", children: [
          /* @__PURE__ */ jsx("div", { className: "overflow-hidden", ref: emblaRef, children: /* @__PURE__ */ jsx("div", { className: "flex", children: TESTIMONIALS.map((t) => /* @__PURE__ */ jsx(
            "div",
            {
              className: "min-w-0 shrink-0 grow-0 basis-full px-2 sm:basis-1/2 lg:basis-1/3",
              children: /* @__PURE__ */ jsxs("figure", { className: "h-full rounded-2xl border border-line bg-white/90 p-7 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card", children: [
                /* @__PURE__ */ jsx(Quote, { size: 28, className: "text-gold/60" }),
                /* @__PURE__ */ jsx("blockquote", { className: "mt-4 text-sm leading-relaxed text-ink/80", children: t.quote }),
                /* @__PURE__ */ jsxs("figcaption", { className: "mt-6 flex items-center gap-3", children: [
                  /* @__PURE__ */ jsx("span", { className: "flex h-11 w-11 items-center justify-center rounded-full bg-[#073f33] text-sm font-bold text-white", children: t.initials }),
                  /* @__PURE__ */ jsxs("div", { children: [
                    /* @__PURE__ */ jsx("p", { className: "text-sm font-bold text-ink", children: t.name }),
                    /* @__PURE__ */ jsx("p", { className: "text-xs text-charcoal/75", children: t.role })
                  ] })
                ] })
              ] })
            },
            t.name
          )) }) }),
          /* @__PURE__ */ jsxs("div", { className: "mt-8 flex items-center justify-center gap-4", children: [
            /* @__PURE__ */ jsx(
              "button",
              {
                onClick: scrollPrev,
                "aria-label": "Previous",
                className: "flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white/90 text-ink transition-all hover:-translate-x-0.5 hover:border-gold hover:text-gold",
                children: /* @__PURE__ */ jsx(ChevronLeft, { size: 18 })
              }
            ),
            /* @__PURE__ */ jsx("div", { className: "flex gap-2", children: TESTIMONIALS.map((_, i) => /* @__PURE__ */ jsx(
              "button",
              {
                onClick: () => scrollTo(i),
                "aria-label": `Go to slide ${i + 1}`,
                className: `h-2 rounded-full transition-all duration-300 ${selected === i ? "w-6 bg-gold" : "w-2 bg-border hover:bg-gold/50"}`
              },
              i
            )) }),
            /* @__PURE__ */ jsx(
              "button",
              {
                onClick: scrollNext,
                "aria-label": "Next",
                className: "flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white/90 text-ink transition-all hover:translate-x-0.5 hover:border-gold hover:text-gold",
                children: /* @__PURE__ */ jsx(ChevronRight, { size: 18 })
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function CTA() {
  return /* @__PURE__ */ jsx("section", { id: "cta", className: "mx-auto max-w-7xl px-5 py-10 lg:px-8 lg:py-16", children: /* @__PURE__ */ jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 36 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, amount: 0.3 },
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
      className: "relative grid overflow-hidden rounded-3xl border border-gold/30 bg-[#fbf1e3] shadow-card lg:grid-cols-2",
      children: [
        /* @__PURE__ */ jsxs("div", { className: "relative z-10 p-8 sm:p-12", children: [
          /* @__PURE__ */ jsxs("h2", { className: "font-serif text-3xl font-bold leading-tight sm:text-4xl text-[#073f33]", children: [
            "Ready to grow your ",
            /* @__PURE__ */ jsx("br", {}),
            " tailoring business?"
          ] }),
          /* @__PURE__ */ jsx("p", { className: "mt-4 max-w-md text-sm leading-relaxed text-charcoal", children: "Join thousands of boutique owners using TailorPro and Luh Style to manage, connect and grow." }),
          /* @__PURE__ */ jsxs("div", { className: "mt-8 flex flex-wrap gap-4", children: [
            /* @__PURE__ */ jsx(
              Link,
              {
                to: "/pricing",
                className: "btn-shine inline-flex rounded-lg bg-[#073f33] px-6 py-4 text-sm font-bold text-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:bg-[#052e25] hover:shadow-card",
                children: "Get Started Free"
              }
            ),
            /* @__PURE__ */ jsx(
              Link,
              {
                to: "/resources",
                className: "inline-flex rounded-lg border border-[#073f33]/40 bg-white/90 px-6 py-4 text-sm font-bold text-[#073f33] transition-all duration-300 hover:-translate-y-1 hover:border-[#073f33] hover:bg-[#073f33] hover:text-white",
                children: "Book a Demo"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "relative min-h-56", children: [
          /* @__PURE__ */ jsx(
            "img",
            {
              src: ctaImage,
              alt: "Tailoring atelier with dress form and measuring tape",
              width: 896,
              height: 640,
              loading: "lazy",
              className: "absolute inset-0 h-full w-full object-cover"
            }
          ),
          /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-[#fbf1e3]/80 via-[#fbf1e3]/10 to-transparent lg:from-[#fbf1e3]/60" }),
          /* @__PURE__ */ jsxs(
            motion.div,
            {
              animate: { y: [0, -10, 0] },
              transition: { duration: 4, repeat: Infinity, ease: "easeInOut" },
              className: "absolute right-6 top-6 flex flex-col items-center gap-1 rounded-full border border-gold/30 bg-white/95 px-5 py-4 shadow-soft backdrop-blur",
              children: [
                /* @__PURE__ */ jsx(Users, { size: 22, className: "text-gold" }),
                /* @__PURE__ */ jsx("span", { className: "text-[11px] font-semibold text-ink", children: "Grow Together" })
              ]
            }
          )
        ] })
      ]
    }
  ) });
}
function Index() {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Hero, {}),
    /* @__PURE__ */ jsx(Features, {}),
    /* @__PURE__ */ jsx(Stats, {}),
    /* @__PURE__ */ jsx(HowItWorks, {}),
    /* @__PURE__ */ jsx(Testimonials, {}),
    /* @__PURE__ */ jsx(CTA, {})
  ] });
}
export {
  Index as component
};
