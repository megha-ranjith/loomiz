import { jsx, jsxs } from "react/jsx-runtime";
import { useLocation, Outlet, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowRight, MapPin, UserRound, Heart, Palette, Sparkles, Building2, MessageCircle, Bookmark, ShieldCheck, Star, Instagram, Mail } from "lucide-react";
import { d as designers, p as posts } from "./mockData-C8yX3Ulz.js";
const heroImage = "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1400&q=90";
const sketchImage = "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1400&q=85";
const footerImage = "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=900&q=85";
const steps = [{
  icon: Sparkles,
  title: "Discover Trends",
  text: "Explore the latest styles, collections and seasonal inspiration."
}, {
  icon: Building2,
  title: "Find Boutiques",
  text: "Search trusted boutiques near you for custom stitching and services."
}, {
  icon: MessageCircle,
  title: "Connect & Chat",
  text: "Message boutiques directly and get expert advice."
}, {
  icon: Bookmark,
  title: "Save Your Style",
  text: "Save favorite looks and organize them in beautiful boards."
}, {
  icon: Palette,
  title: "Stitch Your Dream",
  text: "Request stitching, book appointments and bring your style to life."
}];
const categories = [["Lehengas", "1.2K+ Looks", posts[6].image], ["Sarees", "980+ Looks", posts[5].image], ["Kurtis", "2.4K+ Looks", posts[2].image], ["Anarkalis", "860+ Looks", posts[7].image], ["Bridal Wear", "1.6K+ Looks", posts[0].image], ["Men's Ethnic", "720+ Looks", designers[2].cover]];
const reasons = [["Curated Collections", "Handpicked styles from trusted boutiques & designers."], ["Verified Boutiques", "Only verified and rated boutiques for a reliable experience."], ["Secure & Easy", "Seamless bookings, secure payments and easy communication."], ["Style Inspiration", "Daily dose of fashion trends, tips and style ideas."], ["Community Love", "Join a growing community of fashion lovers and share your style."]];
const articles = [["STYLE GUIDE", "Top 10 Lehenga Trends for Wedding Season 2024", "May 12, 2024", posts[0].image], ["FASHION TIPS", "How to Choose the Perfect Outfit for Every Occasion", "May 8, 2024", posts[1].image], ["DESIGNER SPOTLIGHT", "Meet the Designer: Crafting Timeless Grace", "May 3, 2024", posts[7].image], ["REAL STORIES", "From Our Community: Real Looks, Real Love", "Apr 28, 2024", posts[6].image]];
function LuhStyle() {
  const location = useLocation();
  if (location.pathname !== "/luh-style") {
    return /* @__PURE__ */ jsx(Outlet, {});
  }
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-[#fffbf4] text-ink", children: [
    /* @__PURE__ */ jsxs("main", { className: "pt-20", children: [
      /* @__PURE__ */ jsx("section", { id: "discover", className: "relative overflow-hidden", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto grid max-w-7xl gap-10 px-5 py-14 lg:grid-cols-[0.95fr_1.05fr] lg:px-8 lg:py-20", children: [
        /* @__PURE__ */ jsxs(motion.div, { initial: {
          opacity: 0,
          y: 30
        }, animate: {
          opacity: 1,
          y: 0
        }, transition: {
          duration: 0.7,
          ease: [0.22, 1, 0.36, 1]
        }, className: "relative z-10 flex flex-col justify-center", children: [
          /* @__PURE__ */ jsx(motion.span, { initial: {
            opacity: 0,
            scale: 0.9
          }, animate: {
            opacity: 1,
            scale: 1
          }, transition: {
            duration: 0.5,
            delay: 0.1
          }, className: "w-fit animate-fade-in rounded-full bg-[#f4ead8] px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-gold", children: "Fashion · Boutiques · Community" }),
          /* @__PURE__ */ jsxs(motion.h1, { initial: {
            opacity: 0,
            y: 20
          }, animate: {
            opacity: 1,
            y: 0
          }, transition: {
            duration: 0.7,
            delay: 0.2
          }, className: "mt-8 max-w-xl font-serif text-6xl leading-[0.95] text-[#073f33] sm:text-7xl", children: [
            "Your Style.",
            /* @__PURE__ */ jsx("span", { className: "block text-gold", children: "Our World." })
          ] }),
          /* @__PURE__ */ jsx(motion.p, { initial: {
            opacity: 0,
            y: 20
          }, animate: {
            opacity: 1,
            y: 0
          }, transition: {
            duration: 0.7,
            delay: 0.3
          }, className: "mt-6 max-w-lg text-lg leading-8 text-charcoal", children: "Discover inspiration, connect with trusted boutiques, and get your dream outfits stitched to perfection." }),
          /* @__PURE__ */ jsxs(motion.div, { initial: {
            opacity: 0,
            y: 20
          }, animate: {
            opacity: 1,
            y: 0
          }, transition: {
            duration: 0.7,
            delay: 0.4
          }, className: "mt-8 flex flex-wrap gap-4", children: [
            /* @__PURE__ */ jsxs("a", { href: "#inspiration", className: "btn-shine group inline-flex items-center gap-2 rounded-lg bg-[#073f33] px-6 py-4 text-sm font-bold text-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:bg-[#052e25] hover:shadow-card", children: [
              "Explore Inspiration",
              " ",
              /* @__PURE__ */ jsx(ArrowRight, { size: 17, className: "transition-transform group-hover:translate-x-1" })
            ] }),
            /* @__PURE__ */ jsxs("a", { href: "#boutiques", className: "inline-flex items-center gap-2 rounded-lg border border-[#7c9c91] bg-white/70 px-6 py-4 text-sm font-bold text-[#073f33] transition-all duration-300 hover:border-gold hover:-translate-y-1 hover:shadow-soft", children: [
              "Find Boutiques Near You ",
              /* @__PURE__ */ jsx(MapPin, { size: 16 })
            ] }),
            /* @__PURE__ */ jsxs(Link, { to: "/luh-style/$", params: {
              _splat: "app/login"
            }, className: "inline-flex items-center gap-2 rounded-lg border border-gold bg-white/80 px-6 py-4 text-sm font-bold text-[#073f33] transition-all duration-300 hover:-translate-y-1 hover:bg-[#fff7e8] hover:shadow-soft", children: [
              "Login / Sign Up ",
              /* @__PURE__ */ jsx(UserRound, { size: 16 })
            ] })
          ] }),
          /* @__PURE__ */ jsxs(motion.div, { initial: {
            opacity: 0
          }, animate: {
            opacity: 1
          }, transition: {
            duration: 0.7,
            delay: 0.5
          }, className: "mt-10 flex items-center gap-4", children: [
            /* @__PURE__ */ jsx("div", { className: "flex -space-x-3", children: designers.slice(0, 4).map((designer) => /* @__PURE__ */ jsx(motion.img, { src: designer.avatar, alt: "", className: "h-10 w-10 rounded-full border-2 border-white object-cover", whileHover: {
              scale: 1.1,
              zIndex: 10
            }, transition: {
              duration: 0.2
            } }, designer.id)) }),
            /* @__PURE__ */ jsxs("p", { className: "text-sm font-medium text-charcoal", children: [
              "Join 2.5L+ fashion lovers and growing",
              " ",
              /* @__PURE__ */ jsx(Heart, { className: "inline text-gold", size: 14, fill: "currentColor" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs(motion.div, { initial: {
          opacity: 0,
          scale: 0.95
        }, animate: {
          opacity: 1,
          scale: 1
        }, transition: {
          duration: 0.8,
          delay: 0.3,
          ease: [0.22, 1, 0.36, 1]
        }, className: "relative min-h-[520px]", children: [
          /* @__PURE__ */ jsx("div", { className: "absolute inset-y-0 left-0 z-10 hidden w-32 bg-[#fffbf4] [clip-path:ellipse(55%_60%_at_0%_50%)] lg:block" }),
          /* @__PURE__ */ jsx("img", { src: heroImage, alt: "Elegant ethnic fashion model", className: "h-full min-h-[520px] w-full rounded-bl-[80px] object-cover shadow-card transition-transform duration-700 hover:scale-105" }),
          /* @__PURE__ */ jsxs(motion.div, { initial: {
            opacity: 0,
            x: 20
          }, animate: {
            opacity: 1,
            x: 0
          }, transition: {
            duration: 0.6,
            delay: 0.6
          }, className: "absolute right-8 top-1/2 hidden w-44 -translate-y-1/2 rounded-2xl bg-white/95 p-7 shadow-card lg:block hover-lift", children: [
            /* @__PURE__ */ jsx("div", { className: "mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#f7ead3] text-gold", children: /* @__PURE__ */ jsx(Palette, { size: 34 }) }),
            /* @__PURE__ */ jsx("h3", { className: "mt-6 text-lg font-bold text-ink", children: "From Inspiration to Perfection" }),
            /* @__PURE__ */ jsx("p", { className: "mt-3 text-sm leading-6 text-charcoal/75", children: "Connect. Customize. Create." })
          ] })
        ] })
      ] }) }),
      /* @__PURE__ */ jsx("section", { className: "mx-auto max-w-7xl px-5 lg:px-8", children: /* @__PURE__ */ jsx(motion.div, { initial: {
        opacity: 0,
        y: 30
      }, whileInView: {
        opacity: 1,
        y: 0
      }, viewport: {
        once: true,
        margin: "-100px"
      }, transition: {
        duration: 0.6
      }, className: "grid overflow-hidden rounded-2xl border border-line bg-white/70 shadow-soft md:grid-cols-5", children: steps.map((step, index) => /* @__PURE__ */ jsxs(motion.div, { initial: {
        opacity: 0,
        y: 20
      }, whileInView: {
        opacity: 1,
        y: 0
      }, viewport: {
        once: true
      }, transition: {
        duration: 0.5,
        delay: index * 0.1
      }, className: "border-line p-8 text-center md:border-r md:last:border-r-0 hover-lift", children: [
        /* @__PURE__ */ jsx(motion.div, { whileHover: {
          scale: 1.1,
          rotate: 5
        }, className: "mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-line bg-white text-gold shadow-sm transition-colors hover:bg-[#f4ead8]", children: /* @__PURE__ */ jsx(step.icon, { size: 25 }) }),
        /* @__PURE__ */ jsx("h3", { className: "mt-5 text-base font-bold text-ink", children: step.title }),
        /* @__PURE__ */ jsx("p", { className: "mt-3 text-sm leading-6 text-charcoal/75", children: step.text })
      ] }, step.title)) }) }),
      /* @__PURE__ */ jsxs("section", { id: "collections", className: "mx-auto max-w-7xl px-5 py-16 text-center lg:px-8", children: [
        /* @__PURE__ */ jsxs(motion.div, { initial: {
          opacity: 0,
          y: 20
        }, whileInView: {
          opacity: 1,
          y: 0
        }, viewport: {
          once: true,
          margin: "-100px"
        }, transition: {
          duration: 0.6
        }, children: [
          /* @__PURE__ */ jsx("h2", { className: "font-serif text-3xl text-ink", children: "Popular Categories" }),
          /* @__PURE__ */ jsx("div", { className: "mx-auto mt-2 h-px w-24 bg-gold" })
        ] }),
        /* @__PURE__ */ jsx(motion.div, { initial: {
          opacity: 0
        }, whileInView: {
          opacity: 1
        }, viewport: {
          once: true,
          margin: "-100px"
        }, transition: {
          duration: 0.6,
          delay: 0.2
        }, className: "mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-6", children: categories.map(([title, count, image], index) => /* @__PURE__ */ jsxs(motion.article, { initial: {
          opacity: 0,
          scale: 0.9
        }, whileInView: {
          opacity: 1,
          scale: 1
        }, viewport: {
          once: true
        }, transition: {
          duration: 0.4,
          delay: index * 0.08
        }, whileHover: {
          y: -8
        }, className: "group relative h-56 overflow-hidden rounded-xl shadow-soft", children: [
          /* @__PURE__ */ jsx("img", { src: image, alt: title, className: "h-full w-full object-cover transition duration-500 group-hover:scale-110" }),
          /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent transition-opacity duration-300 group-hover:from-black/80" }),
          /* @__PURE__ */ jsxs("div", { className: "absolute inset-x-0 bottom-0 p-5 text-white", children: [
            /* @__PURE__ */ jsx("h3", { className: "text-lg font-bold", children: title }),
            /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm", children: count })
          ] })
        ] }, title)) }),
        /* @__PURE__ */ jsxs(motion.a, { href: "#inspiration", initial: {
          opacity: 0
        }, whileInView: {
          opacity: 1
        }, viewport: {
          once: true
        }, transition: {
          duration: 0.5,
          delay: 0.6
        }, className: "mt-8 btn-shine inline-flex items-center gap-2 rounded-full bg-[#073f33] px-6 py-3 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-card", children: [
          "Explore All Categories ",
          /* @__PURE__ */ jsx(ArrowRight, { size: 16 })
        ] })
      ] }),
      /* @__PURE__ */ jsx("section", { id: "boutiques", className: "mx-auto max-w-7xl px-5 pb-16 lg:px-8", children: /* @__PURE__ */ jsxs(motion.div, { initial: {
        opacity: 0,
        y: 30
      }, whileInView: {
        opacity: 1,
        y: 0
      }, viewport: {
        once: true,
        margin: "-100px"
      }, transition: {
        duration: 0.7
      }, className: "grid overflow-hidden rounded-2xl border border-line bg-[#fbf1e3] shadow-soft lg:grid-cols-[0.9fr_1.1fr]", children: [
        /* @__PURE__ */ jsxs("div", { className: "p-10 lg:p-12", children: [
          /* @__PURE__ */ jsxs("h2", { className: "font-serif text-4xl leading-tight text-ink", children: [
            "Your Dream Outfit,",
            /* @__PURE__ */ jsxs("span", { className: "block", children: [
              "Just the Way ",
              /* @__PURE__ */ jsx("span", { className: "text-gold", children: "You Imagined" })
            ] })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "mt-5 max-w-md leading-7 text-charcoal", children: "Connect with expert designers and tailors who bring your imagination to life with precision and perfection." }),
          /* @__PURE__ */ jsx("div", { className: "mt-8 flex flex-wrap gap-5 text-sm font-semibold text-charcoal", children: [{
            icon: Palette,
            text: "Custom Designs"
          }, {
            icon: ShieldCheck,
            text: "Perfect Fit"
          }, {
            icon: Star,
            text: "Premium Quality"
          }].map((item, i) => /* @__PURE__ */ jsxs(motion.span, { initial: {
            opacity: 0,
            x: -10
          }, whileInView: {
            opacity: 1,
            x: 0
          }, viewport: {
            once: true
          }, transition: {
            duration: 0.4,
            delay: 0.3 + i * 0.1
          }, className: "inline-flex items-center gap-2", children: [
            /* @__PURE__ */ jsx(item.icon, { className: "text-gold", size: 18 }),
            item.text
          ] }, item.text)) }),
          /* @__PURE__ */ jsxs(Link, { to: "/luh-style/$", params: {
            _splat: "app/login"
          }, className: "btn-shine mt-9 inline-flex items-center gap-2 rounded-lg bg-[#073f33] px-6 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-card", children: [
            "Get Started ",
            /* @__PURE__ */ jsx(ArrowRight, { size: 16 })
          ] })
        ] }),
        /* @__PURE__ */ jsxs(motion.div, { initial: {
          opacity: 0,
          scale: 0.95
        }, whileInView: {
          opacity: 1,
          scale: 1
        }, viewport: {
          once: true
        }, transition: {
          duration: 0.7,
          delay: 0.2
        }, className: "relative h-full min-h-[340px] overflow-hidden", children: [
          /* @__PURE__ */ jsx("img", { src: sketchImage, alt: "Fashion sketch and tailoring tools", className: "h-full w-full object-cover transition-transform duration-700 hover:scale-110" }),
          /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-opacity duration-300 hover:opacity-100" })
        ] })
      ] }) }),
      /* @__PURE__ */ jsxs("section", { id: "about-us", className: "mx-auto max-w-7xl px-5 pb-16 text-center lg:px-8", children: [
        /* @__PURE__ */ jsxs(motion.div, { initial: {
          opacity: 0,
          y: 20
        }, whileInView: {
          opacity: 1,
          y: 0
        }, viewport: {
          once: true,
          margin: "-100px"
        }, transition: {
          duration: 0.6
        }, children: [
          /* @__PURE__ */ jsx("h2", { className: "font-serif text-3xl text-ink", children: "Why Choose Luh Style?" }),
          /* @__PURE__ */ jsx("div", { className: "mx-auto mt-2 h-px w-24 bg-gold" })
        ] }),
        /* @__PURE__ */ jsx(motion.div, { initial: {
          opacity: 0
        }, whileInView: {
          opacity: 1
        }, viewport: {
          once: true,
          margin: "-100px"
        }, transition: {
          duration: 0.6,
          delay: 0.2
        }, className: "mt-9 grid overflow-hidden rounded-2xl border border-line bg-white/70 shadow-soft md:grid-cols-5", children: reasons.map(([title, text], index) => /* @__PURE__ */ jsxs(motion.div, { initial: {
          opacity: 0,
          y: 20
        }, whileInView: {
          opacity: 1,
          y: 0
        }, viewport: {
          once: true
        }, transition: {
          duration: 0.5,
          delay: index * 0.08
        }, whileHover: {
          y: -5
        }, className: "border-line p-7 md:border-r md:last:border-r-0 hover-lift", children: [
          /* @__PURE__ */ jsx(motion.div, { whileHover: {
            rotate: 360
          }, transition: {
            duration: 0.6
          }, className: "mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#f4ead8] text-gold", children: /* @__PURE__ */ jsx(Sparkles, { size: 28 }) }),
          /* @__PURE__ */ jsx("h3", { className: "mt-4 text-sm font-bold text-ink", children: title }),
          /* @__PURE__ */ jsx("p", { className: "mt-3 text-xs leading-6 text-charcoal/75", children: text })
        ] }, title)) })
      ] }),
      /* @__PURE__ */ jsxs("section", { id: "inspiration", className: "mx-auto max-w-7xl px-5 pb-16 lg:px-8", children: [
        /* @__PURE__ */ jsxs(motion.div, { initial: {
          opacity: 0,
          y: 20
        }, whileInView: {
          opacity: 1,
          y: 0
        }, viewport: {
          once: true,
          margin: "-100px"
        }, transition: {
          duration: 0.6
        }, className: "flex items-end justify-between gap-4", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h2", { className: "font-serif text-3xl text-ink", children: "Get Inspired" }),
            /* @__PURE__ */ jsx("p", { className: "mt-2 text-charcoal", children: "Fresh ideas, real stories and latest trends." })
          ] }),
          /* @__PURE__ */ jsx(Link, { to: "/luh-style/$", params: {
            _splat: "app/login"
          }, className: "btn-shine hidden rounded-lg border border-gold px-5 py-3 text-sm font-bold text-[#073f33] transition-all duration-300 hover:-translate-y-1 hover:shadow-soft sm:inline-flex", children: "View All Articles" })
        ] }),
        /* @__PURE__ */ jsx(motion.div, { initial: {
          opacity: 0
        }, whileInView: {
          opacity: 1
        }, viewport: {
          once: true,
          margin: "-100px"
        }, transition: {
          duration: 0.6,
          delay: 0.2
        }, className: "mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4", children: articles.map(([tag, title, date, image], index) => /* @__PURE__ */ jsxs(motion.article, { initial: {
          opacity: 0,
          y: 30
        }, whileInView: {
          opacity: 1,
          y: 0
        }, viewport: {
          once: true
        }, transition: {
          duration: 0.5,
          delay: index * 0.1
        }, whileHover: {
          y: -8
        }, className: "group overflow-hidden rounded-xl border border-line bg-white shadow-soft transition-all duration-300 hover:shadow-card", children: [
          /* @__PURE__ */ jsxs("div", { className: "relative h-48 overflow-hidden", children: [
            /* @__PURE__ */ jsx("img", { src: image, alt: title, className: "h-full w-full object-cover transition duration-500 group-hover:scale-110" }),
            /* @__PURE__ */ jsx(motion.span, { whileHover: {
              scale: 1.05
            }, className: "absolute bottom-3 left-3 rounded-full bg-[#fff8eb] px-3 py-1 text-[10px] font-bold text-gold", children: tag })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "p-5", children: [
            /* @__PURE__ */ jsx("h3", { className: "text-base font-bold leading-6 text-ink", children: title }),
            /* @__PURE__ */ jsx("p", { className: "mt-4 text-xs text-charcoal/65", children: date })
          ] })
        ] }, title)) })
      ] }),
      /* @__PURE__ */ jsx("section", { className: "mx-auto max-w-7xl px-5 pb-8 lg:px-8", children: /* @__PURE__ */ jsxs(motion.div, { initial: {
        opacity: 0,
        y: 30
      }, whileInView: {
        opacity: 1,
        y: 0
      }, viewport: {
        once: true,
        margin: "-100px"
      }, transition: {
        duration: 0.7
      }, className: "grid items-center gap-6 rounded-2xl border border-line bg-[#fbf1e3] p-8 shadow-soft md:grid-cols-[1fr_1.3fr]", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h2", { className: "font-serif text-3xl text-ink", children: "Stay in Style" }),
          /* @__PURE__ */ jsx("p", { className: "mt-2 text-charcoal", children: "Get the latest trends, offers and style tips straight to your inbox." })
        ] }),
        /* @__PURE__ */ jsxs(motion.form, { initial: {
          opacity: 0,
          x: 20
        }, whileInView: {
          opacity: 1,
          x: 0
        }, viewport: {
          once: true
        }, transition: {
          duration: 0.6,
          delay: 0.2
        }, className: "flex gap-3", onSubmit: (e) => e.preventDefault(), children: [
          /* @__PURE__ */ jsx(motion.input, { whileFocus: {
            scale: 1.02
          }, className: "min-w-0 flex-1 rounded-lg border border-line bg-white px-5 py-4 text-sm transition-all duration-300 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20", placeholder: "Enter your email", type: "email" }),
          /* @__PURE__ */ jsx(motion.button, { whileHover: {
            scale: 1.05
          }, whileTap: {
            scale: 0.95
          }, className: "btn-shine rounded-lg bg-[#073f33] px-6 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-[#052e25]", type: "submit", children: "Subscribe" })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxs("footer", { className: "border-t border-line bg-[#fffdf8]", children: [
      /* @__PURE__ */ jsxs("div", { className: "mx-auto grid max-w-7xl gap-10 px-5 py-12 lg:grid-cols-[1.2fr_2fr_0.9fr] lg:px-8", children: [
        /* @__PURE__ */ jsxs(motion.div, { initial: {
          opacity: 0,
          y: 20
        }, whileInView: {
          opacity: 1,
          y: 0
        }, viewport: {
          once: true
        }, transition: {
          duration: 0.6
        }, children: [
          /* @__PURE__ */ jsx("h2", { className: "font-serif text-4xl text-[#073f33]", children: "Luh Style" }),
          /* @__PURE__ */ jsx("p", { className: "mt-2 text-xs text-charcoal/70", children: "Discover. Connect. Stitch." }),
          /* @__PURE__ */ jsx("p", { className: "mt-5 max-w-xs text-sm leading-7 text-charcoal", children: "Your ultimate fashion destination for inspiration, connection and custom tailoring." }),
          /* @__PURE__ */ jsx("div", { className: "mt-6 flex gap-3", children: [Instagram, Heart, Sparkles, Mail].map((Icon, index) => /* @__PURE__ */ jsx(motion.span, { whileHover: {
            scale: 1.2,
            rotate: 10
          }, whileTap: {
            scale: 0.9
          }, className: "flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-line text-[#073f33] transition-colors hover:border-gold hover:text-gold", children: /* @__PURE__ */ jsx(Icon, { size: 16 }) }, index)) })
        ] }),
        /* @__PURE__ */ jsx(motion.div, { initial: {
          opacity: 0,
          y: 20
        }, whileInView: {
          opacity: 1,
          y: 0
        }, viewport: {
          once: true
        }, transition: {
          duration: 0.6,
          delay: 0.2
        }, className: "grid gap-8 sm:grid-cols-4", children: ["Explore", "Company", "Support", "For Boutiques"].map((title) => /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { className: "text-sm font-bold text-ink", children: title }),
          /* @__PURE__ */ jsxs("div", { className: "mt-4 space-y-3 text-sm text-charcoal/75", children: [
            /* @__PURE__ */ jsx("p", { className: "cursor-pointer transition-colors hover:text-gold", children: "Discover" }),
            /* @__PURE__ */ jsx("p", { className: "cursor-pointer transition-colors hover:text-gold", children: "Boutiques" }),
            /* @__PURE__ */ jsx("p", { className: "cursor-pointer transition-colors hover:text-gold", children: "Collections" }),
            /* @__PURE__ */ jsx("p", { className: "cursor-pointer transition-colors hover:text-gold", children: "Resources" })
          ] })
        ] }, title)) }),
        /* @__PURE__ */ jsx(motion.img, { initial: {
          opacity: 0,
          scale: 0.9
        }, whileInView: {
          opacity: 1,
          scale: 1
        }, viewport: {
          once: true
        }, transition: {
          duration: 0.6,
          delay: 0.3
        }, src: footerImage, alt: "Boutique clothing rack", className: "hidden h-44 w-full rounded-xl object-cover lg:block" })
      ] }),
      /* @__PURE__ */ jsx(motion.p, { initial: {
        opacity: 0
      }, whileInView: {
        opacity: 1
      }, viewport: {
        once: true
      }, transition: {
        duration: 0.5,
        delay: 0.4
      }, className: "pb-8 text-center text-xs text-charcoal/60", children: "© 2026 Luh Style. All rights reserved." })
    ] })
  ] });
}
export {
  LuhStyle as component
};
