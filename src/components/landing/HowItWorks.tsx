import { useState } from "react";
import { motion } from "motion/react";
import {
  Shirt,
  Search,
  MessageCircle,
  Scissors,
  LineChart,
  Play,
  Clock,
  Eye,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "./Reveal";
import videoPoster from "@/assets/cta-atelier.jpg";

interface Step {
  icon: LucideIcon;
  title: string;
  desc: string;
}

const STEPS: Step[] = [
  {
    icon: Shirt,
    title: "Create Your Boutique",
    desc: "Set up your boutique profile and add your services.",
  },
  {
    icon: Search,
    title: "Get Discovered",
    desc: "Customers find you on Luh Style.",
  },
  {
    icon: MessageCircle,
    title: "Connect & Book",
    desc: "Chat, book appointments or place orders.",
  },
  {
    icon: Scissors,
    title: "Deliver Quality",
    desc: "Manage orders and deliver perfect tailoring.",
  },
  {
    icon: LineChart,
    title: "Grow & Earn",
    desc: "Track growth, revenue and build loyal customers.",
  },
];

// Replace with your own product walkthrough video id
const YOUTUBE_ID = "scDAfBpcWFc";

function VideoShowcase() {
  const [playing, setPlaying] = useState(false);

  return (
    <Reveal className="mx-auto mt-12 max-w-4xl">
      <div className="group relative rounded-[2rem] border border-gold/30 bg-gradient-to-br from-primary to-primary-deep p-2.5 shadow-glow sm:p-3">
        {/* browser chrome */}
        <div className="flex items-center gap-1.5 px-3 pb-2.5 pt-1">
          <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-gold" />
          <span className="h-2.5 w-2.5 rounded-full bg-primary-foreground/40" />
          <span className="ml-3 rounded-full bg-primary-foreground/10 px-3 py-0.5 text-[10px] font-medium text-primary-foreground/70">
            loomiz.app/how-it-works
          </span>
        </div>

        <div className="relative aspect-video w-full overflow-hidden rounded-[1.4rem] bg-black">
          {playing ? (
            <iframe
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_ID}?autoplay=1&rel=0`}
              title="Loómiz product walkthrough"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <button
              onClick={() => setPlaying(true)}
              aria-label="Play walkthrough video"
              className="absolute inset-0 h-full w-full"
            >
              <img
                src={videoPoster}
                alt="Watch the Loómiz product walkthrough"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-primary-deep/70 via-transparent to-transparent" />

              <motion.span
                className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gold text-primary-deep shadow-glow"
                animate={{ scale: [1, 1.08, 1] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <span className="absolute inset-0 animate-ping rounded-full bg-gold/40" />
                <Play size={28} className="relative ml-1 fill-current" />
              </motion.span>

              <span className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center gap-3 text-left">
                <span className="rounded-full bg-background/90 px-3 py-1.5 text-xs font-bold text-foreground shadow-soft">
                  ▶ Watch the 2-min demo
                </span>
                <span className="flex items-center gap-1.5 rounded-full bg-background/20 px-3 py-1.5 text-xs font-medium text-primary-foreground backdrop-blur">
                  <Clock size={12} /> 2:14
                </span>
                <span className="flex items-center gap-1.5 rounded-full bg-background/20 px-3 py-1.5 text-xs font-medium text-primary-foreground backdrop-blur">
                  <Eye size={12} /> 48K views
                </span>
              </span>
            </button>
          )}
        </div>
      </div>
    </Reveal>
  );
}

export function HowItWorks() {
  return (
    <section id="how" className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
      <Reveal className="text-center">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
          How it works
        </p>
        <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl lg:text-5xl text-[#073f33]">
          See Loómiz in action
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-charcoal">
          Watch a quick walkthrough, then follow five simple steps to grow your
          boutique.
        </p>
      </Reveal>

      <VideoShowcase />

      <div className="relative mt-20 grid grid-cols-2 gap-y-12 sm:grid-cols-3 lg:grid-cols-5">
        {/* connecting line (desktop) */}
        <div className="pointer-events-none absolute left-0 right-0 top-9 hidden h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent lg:block" />
        {STEPS.map((s, i) => (
          <Reveal
            key={s.title}
            delay={i * 0.12}
            className="relative flex flex-col items-center text-center"
          >
            <div className="group relative flex h-18 w-18 items-center justify-center rounded-full border border-gold/30 bg-white/90 p-5 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-gold hover:shadow-glow">
              <s.icon
                size={26}
                className="text-gold transition-transform duration-300 group-hover:scale-110"
              />
              <span className="absolute -bottom-3 flex h-6 w-6 items-center justify-center rounded-full bg-[#073f33] text-xs font-bold text-white shadow-soft">
                {i + 1}
              </span>
            </div>
            <h3 className="mt-6 text-sm font-bold text-ink">{s.title}</h3>
            <p className="mt-2 max-w-[12rem] text-xs leading-relaxed text-charcoal">
              {s.desc}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
