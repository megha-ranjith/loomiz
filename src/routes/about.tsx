import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Target, Eye, Heart, Sparkles, ArrowRight, Quote } from "lucide-react";
import { PageHero } from "@/components/landing/PageHero";
import { Reveal } from "@/components/landing/Reveal";
import { CountUp } from "@/components/landing/CountUp";
import aboutAtelier from "@/assets/about-atelier.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Our Story & Mission | Loómiz" },
      {
        name: "description",
        content:
          "Loómiz is on a mission to empower tailoring and boutique businesses with modern tools for management, discovery and growth. Meet the team behind it.",
      },
      { property: "og:title", content: "About Us — Loómiz" },
      {
        property: "og:description",
        content: "Empowering boutiques with modern tools to grow.",
      },
      { property: "og:image", content: aboutAtelier },
      { name: "twitter:image", content: aboutAtelier },
    ],
  }),
  component: About,
});

const VALUES = [
  {
    icon: Target,
    title: "Our Mission",
    desc: "Empower every tailor and boutique with tools once reserved for big brands.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    desc: "A world where craft and creativity reach customers everywhere, effortlessly.",
  },
  {
    icon: Heart,
    title: "Our Values",
    desc: "Craft, community and customer obsession guide every decision we make.",
  },
];

const STATS = [
  { value: 1250, suffix: "+", label: "Boutiques", separator: true },
  { value: 250000, suffix: "+", label: "Customers", separator: true },
  { value: 28, suffix: "", label: "Cities" },
  { value: 4.8, suffix: "/5", label: "Rating", decimals: 1 },
];

const TEAM = [
  { name: "Aarav Mehta", role: "Founder & CEO", initials: "AM" },
  { name: "Diya Kapoor", role: "Head of Product", initials: "DK" },
  { name: "Kabir Singh", role: "Head of Design", initials: "KS" },
  { name: "Sara Iyer", role: "Head of Community", initials: "SI" },
];

const JOURNEY = [
  {
    year: "2021",
    title: "The first stitch",
    desc: "Loómiz began in a single boutique, solving real workflow chaos by hand.",
  },
  {
    year: "2022",
    title: "TailorPro launches",
    desc: "Our management suite goes live and onboards 100 boutiques in months.",
  },
  {
    year: "2023",
    title: "Luh Style is born",
    desc: "Discovery meets management — boutiques start reaching new customers.",
  },
  {
    year: "2024",
    title: "Growing nationwide",
    desc: "1,250+ boutiques across 28 cities now run and grow on Loómiz.",
  },
];

function About() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title={
          <>
            Empowering boutiques to{" "}
            <span className="text-gradient-green">flourish</span>
          </>
        }
        subtitle="We started Loómiz because brilliant tailors deserve brilliant tools. Today we help thousands of boutiques run, sell and grow."
      />

      {/* Story */}
      <section className="mx-auto max-w-7xl px-5 pb-16 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <motion.div
              whileHover={{ scale: 1.01 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="group relative overflow-hidden rounded-3xl border border-border shadow-card"
            >
              <img
                src={aboutAtelier}
                alt="A sunlit boutique tailoring atelier with fabric and a dress form"
                width={1280}
                height={960}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-deep/40 via-transparent to-transparent" />
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute bottom-5 left-5 rounded-2xl border border-gold/30 bg-card/95 px-5 py-3 shadow-glow backdrop-blur"
              >
                <p className="font-serif text-2xl font-bold text-primary">
                  <CountUp to={5} suffix="+ yrs" />
                </p>
                <p className="text-xs text-muted-foreground">
                  crafting boutique tools
                </p>
              </motion.div>
            </motion.div>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-gold">
              <Sparkles size={13} /> Our story
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">
              Built by people who{" "}
              <span className="text-gradient-green">love the craft</span>
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Loómiz was born inside a real boutique, watching talented tailors
              juggle notebooks, spreadsheets and missed appointments. We knew
              their artistry deserved better — so we built the platform we
              wished existed.
            </p>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Today, TailorPro and Luh Style work hand in hand to help boutiques
              manage operations and reach the customers who'll love their work.
            </p>
            <figure className="mt-6 rounded-2xl border border-border bg-card p-5 shadow-soft">
              <Quote size={22} className="text-gold/60" />
              <blockquote className="mt-2 text-sm italic leading-relaxed text-foreground/80">
                "Great craft should never be held back by clunky tools. That
                belief is stitched into everything we build."
              </blockquote>
              <figcaption className="mt-3 text-xs font-semibold text-foreground">
                Aarav Mehta ·{" "}
                <span className="text-muted-foreground">Founder & CEO</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-7xl px-5 pb-16 lg:px-8">
        <div className="grid gap-5 lg:grid-cols-3">
          {VALUES.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.1}>
              <article className="group h-full rounded-3xl border border-border bg-card p-7 shadow-soft transition-all duration-300 hover:-translate-y-2 hover:border-gold/40 hover:shadow-card">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold text-primary-deep transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                  <v.icon size={22} />
                </span>
                <h3 className="mt-5 text-lg font-bold text-foreground">
                  {v.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {v.desc}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Journey timeline */}
      <section className="mx-auto max-w-7xl px-5 pb-16 lg:px-8">
        <Reveal className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
            The journey
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">
            How we got here
          </h2>
        </Reveal>
        <div className="relative mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {JOURNEY.map((j, i) => (
            <Reveal key={j.year} delay={i * 0.08}>
              <article className="group relative h-full overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-2 hover:border-gold/40 hover:shadow-card">
                <span className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gold/0 blur-2xl transition-colors duration-500 group-hover:bg-gold/20" />
                <span className="font-serif text-3xl font-bold text-gradient-green">
                  {j.year}
                </span>
                <h3 className="mt-3 text-base font-bold text-foreground">
                  {j.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {j.desc}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-7xl px-5 pb-16 lg:px-8">
        <Reveal className="relative overflow-hidden rounded-3xl bg-primary-deep px-6 py-12 shadow-card">
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gold/15 blur-3xl" />
          <div className="relative grid grid-cols-2 gap-8 md:grid-cols-4">
            {STATS.map((s) => (
              <div
                key={s.label}
                className="text-center text-primary-foreground"
              >
                <p className="font-serif text-3xl font-bold sm:text-4xl">
                  <CountUp
                    to={s.value}
                    suffix={s.suffix}
                    decimals={s.decimals ?? 0}
                    separator={s.separator}
                  />
                </p>
                <p className="mt-1 text-sm text-primary-foreground/75">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Team */}
      <section className="mx-auto max-w-7xl px-5 pb-16 lg:px-8">
        <Reveal className="text-center">
          <p className="flex items-center justify-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-gold">
            <Sparkles size={13} /> The team
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">
            Meet the makers
          </h2>
        </Reveal>
        <div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-4">
          {TEAM.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.08}>
              <article className="group h-full rounded-3xl border border-border bg-card p-6 text-center shadow-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-card">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground transition-transform duration-300 group-hover:scale-110 group-hover:bg-primary-deep">
                  {m.initials}
                </span>
                <h3 className="mt-4 text-sm font-bold text-foreground">
                  {m.name}
                </h3>
                <p className="mt-1 text-xs text-muted-foreground">{m.role}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-8 lg:pb-28">
        <Reveal className="relative overflow-hidden rounded-3xl border border-gold/30 bg-accent/40 px-6 py-12 text-center shadow-card">
          <div className="pointer-events-none absolute -left-16 -bottom-16 h-56 w-56 rounded-full bg-primary/10 blur-3xl" />
          <h2 className="relative font-serif text-2xl font-bold sm:text-3xl">
            Want to join our story?
          </h2>
          <p className="relative mx-auto mt-3 max-w-md text-sm text-muted-foreground">
            Start running and growing your boutique with Loómiz today.
          </p>
          <div className="relative mt-7 flex flex-wrap justify-center gap-4">
            <Link
              to="/pricing"
              className="btn-shine group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-soft transition-all duration-300 hover:-translate-y-1 hover:bg-primary-deep"
            >
              Get Started
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
            <Link
              to="/resources"
              className="inline-flex rounded-full border border-primary/40 bg-card px-7 py-3.5 text-sm font-semibold text-primary transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:bg-primary hover:text-primary-foreground"
            >
              Explore Resources
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
