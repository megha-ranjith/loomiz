import { createFileRoute } from "@tanstack/react-router";
import {
  BookOpen,
  FileText,
  Video,
  LifeBuoy,
  Code2,
  Newspaper,
  ArrowRight,
} from "lucide-react";
import { PageHero } from "@/components/landing/PageHero";
import { Reveal } from "@/components/landing/Reveal";

export const Route = createFileRoute("/resources")({
  head: () => ({
    meta: [
      { title: "Resources — Guides, Help & Docs for Boutiques | Loómiz" },
      {
        name: "description",
        content:
          "Everything you need to master Loómiz — help center, step-by-step guides, video tutorials, blog articles and developer docs.",
      },
      { property: "og:title", content: "Resources — Loómiz" },
      {
        property: "og:description",
        content: "Guides, tutorials, help center and docs for Loómiz.",
      },
    ],
  }),
  component: Resources,
});

const RESOURCES = [
  {
    icon: LifeBuoy,
    title: "Help Center",
    desc: "Answers to common questions and account help.",
    tag: "Support",
  },
  {
    icon: BookOpen,
    title: "Guides",
    desc: "Step-by-step playbooks to grow your boutique.",
    tag: "Learn",
  },
  {
    icon: Video,
    title: "Video Tutorials",
    desc: "Watch and learn every feature in minutes.",
    tag: "Watch",
  },
  {
    icon: Newspaper,
    title: "Blog",
    desc: "Fashion business tips, trends and success stories.",
    tag: "Read",
  },
  {
    icon: FileText,
    title: "Templates",
    desc: "Ready-made invoices, contracts and checklists.",
    tag: "Download",
  },
  {
    icon: Code2,
    title: "API Docs",
    desc: "Build custom integrations on the Loómiz API.",
    tag: "Developers",
  },
];

const ARTICLES = [
  { title: "10 ways to get more bookings this season", read: "5 min read" },
  {
    title: "Pricing your tailoring services the right way",
    read: "7 min read",
  },
  { title: "Building a brand customers love on Luh Style", read: "6 min read" },
];

function Resources() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title={
          <>
            Learn, grow &{" "}
            <span className="text-gradient-green">get support</span>
          </>
        }
        subtitle="Guides, tutorials and tools to help you get the most out of Loómiz."
      />

      <section className="mx-auto max-w-7xl px-5 pb-16 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {RESOURCES.map((r, i) => (
            <Reveal key={r.title} delay={(i % 3) * 0.08}>
              <article className="group flex h-full flex-col rounded-3xl border border-border bg-card p-7 shadow-soft transition-all duration-300 hover:-translate-y-2 hover:border-gold/40 hover:shadow-card">
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                    <r.icon size={22} />
                  </span>
                  <span className="rounded-full bg-muted px-2.5 py-1 text-[11px] font-semibold text-muted-foreground">
                    {r.tag}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-foreground">
                  {r.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {r.desc}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-all group-hover:gap-2.5">
                  Explore <ArrowRight size={15} />
                </span>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-8 lg:pb-28">
        <Reveal>
          <h2 className="font-serif text-2xl font-bold sm:text-3xl">
            Latest from the blog
          </h2>
        </Reveal>
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {ARTICLES.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.1}>
              <a
                href="/resources"
                className="group block h-full rounded-3xl border border-border bg-cream/40 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/40 hover:bg-card hover:shadow-soft"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-gold">
                  {a.read}
                </p>
                <h3 className="mt-3 text-lg font-bold leading-snug text-foreground group-hover:text-primary">
                  {a.title}
                </h3>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                  Read article <ArrowRight size={15} />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
