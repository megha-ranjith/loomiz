import {
  Instagram,
  Facebook,
  Youtube,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
import { Link } from "@tanstack/react-router";

const COLUMNS = [
  {
    title: "Products",
    links: ["TailorPro", "Luh Style", "Pricing", "Features"],
  },
  {
    title: "Company",
    links: ["About Us", "Contact Us", "Privacy Policy", "Terms & Conditions"],
  },
  { title: "Resources", links: ["Help Center", "Guides", "Blog", "API Docs"] },
];

const SOCIALS = [Instagram, Facebook, Youtube, MessageCircle];

export function Footer() {
  return (
    <footer className="border-t border-line bg-[#fffdf8]">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 lg:grid-cols-5 lg:px-8">
        <div className="lg:col-span-2">
          <Link to="/" className="font-serif text-2xl font-bold text-[#073f33]">
            Loómiz<sup className="text-gold">®</sup>
          </Link>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-charcoal/75">
            Loómiz combines tailoring management, ecommerce and social discovery
            in one modern platform.
          </p>
          <div className="mt-5 flex gap-3">
            {SOCIALS.map((Icon, i) => (
              <a
                key={i}
                href="#top"
                aria-label="Social link"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/30 text-gold transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold hover:text-white"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {COLUMNS.map((col) => (
          <div key={col.title}>
            <p className="text-sm font-bold text-ink">{col.title}</p>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((link) => (
                <li key={link}>
                  <a
                    href="#top"
                    className="text-sm text-charcoal/75 transition-colors hover:text-gold"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <p className="text-sm font-bold text-ink">Newsletter</p>
          <p className="mt-4 text-sm text-charcoal/75">
            Stay updated with our latest features and offers.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-4 flex items-center gap-2 rounded-full border border-line bg-white/90 p-1.5 pl-4 shadow-soft focus-within:border-gold"
          >
            <input
              type="email"
              required
              placeholder="Enter your email"
              className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-charcoal/60"
            />
            <button
              type="submit"
              aria-label="Subscribe"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#073f33] text-white transition-transform hover:scale-105 active:scale-95"
            >
              <ArrowRight size={16} />
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-line py-5">
        <p className="text-center text-xs text-charcoal/60">
          © 2026 Loómiz. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
