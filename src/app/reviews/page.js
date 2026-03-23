import Link from "next/link";

export const metadata = {
  title: "Reviews | Reliable Home Pros — 500+ 5-Star Reviews",
  description: "See what Chicago-area homeowners say about Reliable Home Pros. 500+ five-star reviews for plumbing, electrical, and HVAC services.",
};

const testimonials = [
  {
    quote: "Our basement was flooding at 2 AM on a Sunday. I called Reliable Home Pros and a technician was here within 45 minutes. They found the issue, fixed it, and even helped us clean up. Absolutely lifesavers.",
    name: "Mike R.",
    location: "Naperville, IL",
    service: "Plumbing — Emergency Flood Repair",
    stars: 5,
  },
  {
    quote: "Had our entire electrical panel upgraded from 100 to 200 amps. The crew was professional, explained everything in plain English, and passed inspection on the first try. Very fair price too.",
    name: "Sarah L.",
    location: "Aurora, IL",
    service: "Electrical — Panel Upgrade",
    stars: 5,
  },
  {
    quote: "Best HVAC company we have ever used. They installed a new high-efficiency furnace in one day and the difference in our heating bills is unbelievable. Will use them for everything going forward.",
    name: "Carlos D.",
    location: "Wheaton, IL",
    service: "HVAC — Furnace Installation",
    stars: 5,
  },
  {
    quote: "They installed a tankless water heater for us and the whole process was seamless. Showed up on time, finished ahead of schedule, and even walked us through the new system. Great experience.",
    name: "Linda P.",
    location: "Downers Grove, IL",
    service: "Plumbing — Water Heater Installation",
    stars: 5,
  },
  {
    quote: "We needed an EV charger installed in our garage. They ran a dedicated circuit, mounted the charger, and made sure everything was up to code. Done in half a day. Highly recommend.",
    name: "Jason K.",
    location: "Glen Ellyn, IL",
    service: "Electrical — EV Charger Installation",
    stars: 5,
  },
  {
    quote: "Our AC died in the middle of July. They came out the same afternoon, diagnosed a bad compressor, and had us cool again the next morning. Honest pricing, no pressure to upsell. We have used them three times now.",
    name: "Patricia W.",
    location: "Lisle, IL",
    service: "HVAC — AC Repair",
    stars: 5,
  },
  {
    quote: "I had a small leak under the kitchen sink that turned out to be a bigger issue behind the wall. They were upfront about the scope, gave me options, and fixed everything perfectly. No surprises on the bill.",
    name: "David M.",
    location: "Bolingbrook, IL",
    service: "Plumbing — Leak Repair",
    stars: 5,
  },
  {
    quote: "They rewired our entire 1960s ranch house. It was a big job but they were organized, respectful of our space, and the work was impeccable. The inspector said it was the cleanest rewire he had seen.",
    name: "Karen & Tom S.",
    location: "Lombard, IL",
    service: "Electrical — Whole-Home Rewiring",
    stars: 5,
  },
];

function Stars({ count }) {
  return (
    <div className="flex gap-1 mb-4">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="text-[var(--orange)] text-lg">★</span>
      ))}
    </div>
  );
}

export default function ReviewsPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-[var(--blue)] py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--orange)] block mb-3">Customer Stories</span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white" style={{ fontFamily: "'Montserrat', sans-serif" }}>
            Reviews
          </h1>
          <p className="text-white/50 mt-4 max-w-xl mx-auto">
            Do not just take our word for it — hear from the homeowners we serve every day.
          </p>
        </div>
        <div className="h-1 bg-gradient-to-r from-transparent via-[var(--orange)] to-transparent mt-16 max-w-md mx-auto" />
      </section>

      {/* Reviews Grid */}
      <section className="bg-[var(--light-gray)]">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="bg-white rounded-lg p-8 border border-[var(--border)] hover:shadow-lg transition-shadow duration-300 flex flex-col"
              >
                <Stars count={t.stars} />
                <blockquote className="text-[var(--charcoal)] leading-relaxed flex-1 italic text-sm">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <div className="mt-6 pt-5 border-t border-[var(--border)]">
                  <div className="font-bold text-[var(--charcoal)]">{t.name}</div>
                  <div className="text-xs text-[var(--medium-gray)] mt-0.5">{t.location} — {t.service}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[var(--blue)] py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-4" style={{ fontFamily: "'Montserrat', sans-serif" }}>
            Join 500+ Happy Homeowners
          </h2>
          <p className="text-white/50 mb-8">Experience the Reliable Home Pros difference for yourself.</p>
          <Link
            href="/contact"
            className="inline-block px-8 py-4 bg-[var(--orange)] text-white font-bold uppercase tracking-wider text-sm hover:bg-[var(--orange-light)] transition-colors rounded"
          >
            Request Service
          </Link>
        </div>
      </section>
    </>
  );
}
