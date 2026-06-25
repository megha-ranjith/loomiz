import { Instagram, Facebook, Youtube, MessageCircle, ArrowRight } from "lucide-react";

const COLUMNS = [
  { title: "Products", links: ["TailorPro", "Luh Style", "Pricing", "Features"] },
  { title: "Company", links: ["About Us", "Contact Us", "Privacy Policy", "Terms & Conditions"] },
  { title: "Resources", links: ["Help Center", "Guides", "Blog", "API Docs"] },
];

const SOCIALS = [Instagram, Facebook, Youtube, MessageCircle];

export function Footer() {
  return (
    <footer className="border-t border-border bg-cream/60">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 lg:grid-cols-5 lg:px-8">
        <div className="lg:col-span-2">
          <p className="font-serif text-2xl font-bold text-primary">
            Loómiz<sup className="text-gold">®</sup>
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Loómiz combines tailoring management, ecommerce and social discovery in one
            modern platform.
          </p>
          <div className="mt-5 flex gap-3">
            {SOCIALS.map((Icon, i) => (
              <a
                key={i}
                href="#top"
                aria-label="Social link"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/30 text-gold transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold hover:text-primary-deep"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {COLUMNS.map((col) => (
          <div key={col.title}>
            <p className="text-sm font-bold text-foreground">{col.title}</p>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((link) => (
                <li key={link}>
                  <a
                    href="#top"
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <p className="text-sm font-bold text-foreground">Newsletter</p>
          <p className="mt-4 text-sm text-muted-foreground">
            Stay updated with our latest features and offers.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-4 flex items-center gap-2 rounded-full border border-border bg-card p-1.5 pl-4 shadow-soft focus-within:border-gold"
          >
            <input
              type="email"
              required
              placeholder="Enter your email"
              className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
            />
            <button
              type="submit"
              aria-label="Subscribe"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold text-primary-deep transition-transform hover:scale-105 active:scale-95"
            >
              <ArrowRight size={16} />
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-border py-5">
        <p className="text-center text-xs text-muted-foreground">
          © 2026 Loómiz. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
