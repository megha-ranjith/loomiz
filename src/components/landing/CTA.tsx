import { motion } from "motion/react";
import { Users } from "lucide-react";
import { Link } from "@tanstack/react-router";
import ctaImage from "@/assets/cta-atelier.jpg";

export function CTA() {
  return (
    <section id="cta" className="mx-auto max-w-7xl px-5 py-10 lg:px-8 lg:py-16">
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative grid overflow-hidden rounded-3xl border border-gold/30 bg-[#fbf1e3] shadow-card lg:grid-cols-2"
      >
        <div className="relative z-10 p-8 sm:p-12">
          <h2 className="font-serif text-3xl font-bold leading-tight sm:text-4xl text-[#073f33]">
            Ready to grow your <br /> tailoring business?
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-charcoal">
            Join thousands of boutique owners using TailorPro and Luh Style to
            manage, connect and grow.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/pricing"
              className="btn-shine inline-flex rounded-lg bg-[#073f33] px-6 py-4 text-sm font-bold text-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:bg-[#052e25] hover:shadow-card"
            >
              Get Started Free
            </Link>
            <Link
              to="/resources"
              className="inline-flex rounded-lg border border-[#073f33]/40 bg-white/90 px-6 py-4 text-sm font-bold text-[#073f33] transition-all duration-300 hover:-translate-y-1 hover:border-[#073f33] hover:bg-[#073f33] hover:text-white"
            >
              Book a Demo
            </Link>
          </div>
        </div>

        <div className="relative min-h-56">
          <img
            src={ctaImage}
            alt="Tailoring atelier with dress form and measuring tape"
            width={896}
            height={640}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#fbf1e3]/80 via-[#fbf1e3]/10 to-transparent lg:from-[#fbf1e3]/60" />
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute right-6 top-6 flex flex-col items-center gap-1 rounded-full border border-gold/30 bg-white/95 px-5 py-4 shadow-soft backdrop-blur"
          >
            <Users size={22} className="text-gold" />
            <span className="text-[11px] font-semibold text-ink">
              Grow Together
            </span>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
