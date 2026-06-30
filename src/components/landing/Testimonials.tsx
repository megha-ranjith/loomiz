import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { Reveal } from "./Reveal";

const TESTIMONIALS = [
  {
    quote:
      "TailorPro has simplified our daily operations. Managing orders and staff has never been easier!",
    name: "Anjali Reddy",
    role: "Label Ananya, Bangalore",
    initials: "AR",
  },
  {
    quote:
      "Luh Style helped us reach thousands of new customers. Our brand visibility has grown so much!",
    name: "Rohit Shetty",
    role: "The Designer's Loft, Bangalore",
    initials: "RS",
  },
  {
    quote:
      "From bookings to payments, everything is in one place. Highly recommended for every boutique.",
    name: "Meera Nair",
    role: "Ethnic Studio, Mumbai",
    initials: "MN",
  },
  {
    quote:
      "The analytics gave us clarity we never had. We doubled our repeat customers in six months.",
    name: "Priya Sharma",
    role: "Stitch & Story, Delhi",
    initials: "PS",
  },
  {
    quote:
      "Appointment booking cut our no-shows in half. Customers love the reminders and easy rescheduling.",
    name: "Karan Malhotra",
    role: "Bespoke Threads, Pune",
    initials: "KM",
  },
  {
    quote:
      "We showcase every new collection on Luh Style and watch enquiries roll in the same day.",
    name: "Fatima Khan",
    role: "Zariya Couture, Hyderabad",
    initials: "FK",
  },
  {
    quote:
      "The chat feature keeps every customer conversation in one place. Nothing slips through anymore.",
    name: "Vivek Menon",
    role: "Tailor's Mark, Kochi",
    initials: "VM",
  },
  {
    quote:
      "Onboarding was effortless and the support team is wonderful. Loómiz truly understands boutiques.",
    name: "Sneha Patil",
    role: "Drape & Co, Nagpur",
    initials: "SP",
  },
];

export function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });
  const [selected, setSelected] = useState(0);

  const scrollTo = useCallback(
    (i: number) => emblaApi?.scrollTo(i),
    [emblaApi],
  );
  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    const id = setInterval(() => emblaApi.scrollNext(), 5000);
    return () => {
      clearInterval(id);
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  return (
    <section
      id="testimonials"
      className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28"
    >
      <Reveal className="text-center">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
          What our partners say
        </p>
        <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl text-[#073f33]">
          Trusted by boutique owners like you
        </h2>
      </Reveal>

      <Reveal delay={0.1} className="relative mt-14">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="min-w-0 shrink-0 grow-0 basis-full px-2 sm:basis-1/2 lg:basis-1/3"
              >
                <figure className="h-full rounded-2xl border border-line bg-white/90 p-7 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card">
                  <Quote size={28} className="text-gold/60" />
                  <blockquote className="mt-4 text-sm leading-relaxed text-ink/80">
                    {t.quote}
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#073f33] text-sm font-bold text-white">
                      {t.initials}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-ink">{t.name}</p>
                      <p className="text-xs text-charcoal/75">{t.role}</p>
                    </div>
                  </figcaption>
                </figure>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            onClick={scrollPrev}
            aria-label="Previous"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white/90 text-ink transition-all hover:-translate-x-0.5 hover:border-gold hover:text-gold"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="flex gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => scrollTo(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  selected === i
                    ? "w-6 bg-gold"
                    : "w-2 bg-border hover:bg-gold/50"
                }`}
              />
            ))}
          </div>
          <button
            onClick={scrollNext}
            aria-label="Next"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white/90 text-ink transition-all hover:translate-x-0.5 hover:border-gold hover:text-gold"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </Reveal>
    </section>
  );
}
