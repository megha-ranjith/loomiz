import { motion } from "motion/react";
import {
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Store,
  Heart,
  MessageCircle,
  Calendar,
  TrendingUp,
} from "lucide-react";
import heroModel from "@/assets/hero-model.jpg";

const badges = [
  { icon: Sparkles, label: "All-in-One Platform" },
  { icon: Store, label: "Trusted by 1000+ Boutiques" },
  { icon: ShieldCheck, label: "Secure & Reliable" },
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#fffbf4] pt-32 pb-20 lg:pt-40"
    >
      {/* ambient blobs */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-gold/15 blur-3xl" />
      <div className="pointer-events-none absolute top-40 right-0 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:px-8">
        {/* Left copy */}
        <div>
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full bg-gold-soft/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-accent-foreground ring-1 ring-gold/30"
          >
            TailorPro · Luh Style
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="mt-6 font-serif text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl text-[#073f33]"
          >
            One Platform to <br />
            <span className="text-gold">Run, Sell & Grow</span> <br />
            Your Tailoring Business
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-6 max-w-md text-base leading-relaxed text-charcoal"
          >
            TailorPro combines powerful business management with Luh Style's
            fashion discovery and social experience — helping you manage
            operations and attract more customers.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#features"
              className="btn-shine group inline-flex items-center gap-2 rounded-lg bg-[#073f33] px-6 py-4 text-sm font-bold text-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:bg-[#052e25] hover:shadow-card"
            >
              Explore Products{" "}
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-10 flex flex-wrap gap-x-7 gap-y-3"
          >
            {badges.map((b) => (
              <div
                key={b.label}
                className="flex items-center gap-2 text-sm text-charcoal"
              >
                <b.icon size={16} className="text-gold" />
                {b.label}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right mockups */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto h-[480px] w-full max-w-md lg:h-[520px]"
        >
          {/* Dashboard card */}
          <div className="animate-float-slow absolute left-0 top-6 w-[62%] rounded-2xl border border-border bg-card p-4 shadow-card">
            <p className="font-serif text-base font-bold text-primary">
              TailorPro
            </p>
            <p className="text-[11px] text-muted-foreground">
              Manage your boutique
            </p>
            <div className="mt-3 rounded-lg bg-muted/70 p-3">
              <p className="text-[11px] font-semibold text-foreground/70">
                Dashboard
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <div className="rounded-md bg-card p-2 shadow-soft">
                  <p className="text-[9px] text-muted-foreground">
                    Total Orders
                  </p>
                  <p className="text-sm font-bold text-foreground">128</p>
                </div>
                <div className="rounded-md bg-card p-2 shadow-soft">
                  <p className="text-[9px] text-muted-foreground">Revenue</p>
                  <p className="text-sm font-bold text-primary">₹1,24,680</p>
                </div>
              </div>
              <p className="mt-3 text-[10px] font-semibold text-foreground/70">
                Upcoming Appointments
              </p>
              {[
                ["10:00 AM", "Blouse Fitting"],
                ["11:30 AM", "Lehenga Trial"],
                ["02:00 PM", "Suit Alteration"],
              ].map(([time, task]) => (
                <div key={task} className="mt-1.5 flex items-center gap-2">
                  <span className="text-[9px] font-medium text-gold">
                    {time}
                  </span>
                  <span className="text-[10px] text-foreground/80">{task}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Fashion feed card */}
          <div
            className="animate-float-soft absolute right-0 top-0 w-[58%] overflow-hidden rounded-2xl border border-border bg-card shadow-card"
            style={{ animationDelay: "0.8s" }}
          >
            <div className="flex items-center justify-between px-3 pt-3">
              <div>
                <p className="font-serif text-sm font-bold text-primary">
                  Luh Style
                </p>
                <p className="text-[10px] text-muted-foreground">
                  Showcase &amp; connect
                </p>
              </div>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold/15">
                <Heart size={12} className="text-gold" />
              </span>
            </div>
            <div className="mt-2 flex gap-3 px-3 text-[10px] font-medium text-muted-foreground">
              <span className="text-primary">For You</span>
              <span>Following</span>
              <span>Trending</span>
            </div>
            <div className="relative mt-2">
              <img
                src={heroModel}
                alt="Boutique fashion model in an embroidered saree"
                width={640}
                height={896}
                className="h-56 w-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent p-3">
                <p className="text-xs font-semibold text-white">
                  Minimal Elegance ✨
                </p>
                <div className="mt-1 flex items-center gap-3 text-[10px] text-white/90">
                  <span className="flex items-center gap-1">
                    <Heart size={11} /> 1.2K
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageCircle size={11} /> 96
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Floating chips */}
          <motion.div
            className="absolute -bottom-2 left-[42%] flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2 shadow-glow"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gold/15">
              <Calendar size={14} className="text-gold" />
            </span>
            <span className="text-[11px] font-semibold text-foreground">
              Booked!
            </span>
          </motion.div>

          <motion.div
            className="absolute right-6 top-1/2 flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2 shadow-soft"
            animate={{ y: [0, 9, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
          >
            <TrendingUp size={14} className="text-primary" />
            <span className="text-[11px] font-semibold text-foreground">
              +38% sales
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
