import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/landing/Hero";
import { Features } from "@/components/landing/Features";
import { Stats } from "@/components/landing/Stats";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Testimonials } from "@/components/landing/Testimonials";
import { CTA } from "@/components/landing/CTA";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Loómiz — Run, Sell & Grow Your Tailoring Business" },
      {
        name: "description",
        content:
          "Loómiz unites TailorPro business management with Luh Style fashion discovery — manage orders, bookings and payments while attracting more customers.",
      },
      {
        property: "og:title",
        content: "Loómiz — One Platform for Tailoring Businesses",
      },
      {
        property: "og:description",
        content:
          "Manage operations and grow your boutique with TailorPro and Luh Style, all in one modern platform.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <Features />
      <Stats />
      <HowItWorks />
      <Testimonials />
      <CTA />
    </>
  );
}
