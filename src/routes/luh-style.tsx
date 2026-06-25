import { createFileRoute } from "@tanstack/react-router";
import { Compass, Heart, Play, Users, Sparkles, TrendingUp } from "lucide-react";
import { PageHero } from "@/components/landing/PageHero";
import { Reveal } from "@/components/landing/Reveal";

export const Route = createFileRoute("/luh-style")({
  head: () => ({
    meta: [
      { title: "Luh Style — Fashion Discovery & Social for Boutiques | Loómiz" },
      {
        name: "description",
        content:
          "Luh Style is where fashion is discovered — explore trends, reels, designers and boutiques near you, and grow your brand's social presence.",
      },
      { property: "og:title", content: "Luh Style — Fashion Discovery | Loómiz" },
      {
        property: "og:description",
        content: "Explore trends, reels and boutiques near you with Luh Style.",
      },
    ],
  }),
  component: LuhStyle,
});

const FEATURES = [
  { icon: Compass, title: "Trend Discovery", desc: "Surface the latest outfits, fabrics and styles tailored to your taste." },
  { icon: Play, title: "Style Reels", desc: "Short, scroll-stopping videos that showcase your collections." },
  { icon: Users, title: "Designers Near You", desc: "Find and follow boutiques and tailors in your city." },
  { icon: Heart, title: "Save & Collections", desc: "Bookmark looks you love and build mood boards." },
  { icon: Sparkles, title: "Personalised Feed", desc: "A For You feed that learns what your customers adore." },
  { icon: TrendingUp, title: "Trending Boutiques", desc: "Get discovered as a rising brand in your community." },
];

function LuhStyle() {
  return (
    <>
      <PageHero
        eyebrow="Luh Style"
        title={
          <>
            Where fashion is <span className="text-gradient-green">discovered</span>
          </>
        }
        subtitle="A social home for style — explore trends, reels and boutiques near you, and turn followers into loyal customers."
      />

      <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-8 lg:pb-28">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 0.08}>
              <article className="group h-full rounded-3xl border border-border bg-card p-7 shadow-soft transition-all duration-300 hover:-translate-y-2 hover:border-gold/40 hover:shadow-card">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold text-primary-deep transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                  <f.icon size={22} />
                </span>
                <h3 className="mt-5 text-lg font-bold text-foreground">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16 overflow-hidden rounded-3xl border border-gold/30 bg-gradient-to-br from-primary to-primary-deep px-8 py-12 text-center text-primary-foreground shadow-card">
          <h2 className="font-serif text-3xl font-bold sm:text-4xl">Get your boutique discovered</h2>
          <p className="mx-auto mt-3 max-w-md text-primary-foreground/80">
            Join Luh Style and put your collections in front of thousands of fashion lovers.
          </p>
          <a
            href="/pricing"
            className="btn-shine mt-7 inline-flex rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-primary-deep transition-all duration-300 hover:-translate-y-1"
          >
            Start free
          </a>
        </Reveal>
      </section>
    </>
  );
}
