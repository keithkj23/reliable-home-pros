import Link from "next/link";

export const metadata = {
  title: "Reliable Home Pros | Chicago Plumbing, Electrical & HVAC Services",
  description: "Trusted home service experts in the Chicago suburbs. Licensed & insured plumbing, electrical, and HVAC. Same-day service available. Call (630) 555-0187.",
};

const stats = [
  { value: "20+", label: "Years of Experience" },
  { value: "500+", label: "5-Star Reviews" },
  { value: "24/7", label: "Emergency Service" },
  { value: "100%", label: "Satisfaction Guarantee" },
];

const services = [
  {
    icon: "🔧",
    title: "Plumbing",
    desc: "From leaky faucets to full sewer line replacements. Fast, reliable plumbing service when you need it most.",
  },
  {
    icon: "⚡",
    title: "Electrical",
    desc: "Panel upgrades, rewiring, lighting, and EV charger installations. Safe, code-compliant electrical work.",
  },
  {
    icon: "❄️",
    title: "HVAC",
    desc: "AC and furnace repair, installation, and maintenance. Stay comfortable year-round with our HVAC experts.",
  },
];

const reviews = [
  {
    quote: "Our basement was flooding at 2 AM and they had someone here within an hour. Absolutely saved us. Cannot recommend enough.",
    name: "Mike R.",
    location: "Naperville, IL",
    stars: 5,
  },
  {
    quote: "Had our entire electrical panel upgraded. The crew was professional, explained everything clearly, and left the place spotless.",
    name: "Sarah L.",
    location: "Aurora, IL",
    stars: 5,
  },
  {
    quote: "Best HVAC company we have ever used. Installed a new furnace in one day and the price was very fair. Will use again for sure.",
    name: "Carlos D.",
    location: "Wheaton, IL",
    stars: 5,
  },
];

export default function HomePage() {
  return (
    <>
      {/* ═══ HERO ═══ */}
      <section className="relative bg-[var(--blue)] overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E\")" }} />

        <div className="relative max-w-6xl mx-auto px-6 py-28 md:py-40">
          <div className="max-w-2xl">
            <div className="animate-fade-up">
              <span className="inline-block px-4 py-1.5 bg-[var(--orange)]/10 border border-[var(--orange)]/30 text-[var(--orange)] text-xs font-bold uppercase tracking-[0.2em] rounded-full mb-8">
                Licensed &bull; Bonded &bull; Insured
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-[1.1] mb-6 animate-fade-up-delay-1" style={{ fontFamily: "'Montserrat', sans-serif" }}>
              Chicago&apos;s Trusted{" "}
              <span className="text-[var(--orange)]">Home Service Experts</span>
            </h1>

            <p className="text-lg md:text-xl text-white/60 leading-relaxed mb-10 max-w-lg animate-fade-up-delay-2">
              Plumbing, electrical, and HVAC services for homeowners across the Chicago suburbs. Same-day service available — because your home cannot wait.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 animate-fade-up-delay-3">
              <Link
                href="/contact"
                className="px-8 py-4 bg-[var(--orange)] text-white font-bold uppercase tracking-wider text-sm hover:bg-[var(--orange-light)] transition-colors rounded text-center"
              >
                Request Service Now
              </Link>
              <a
                href="tel:+16305550187"
                className="px-8 py-4 border-2 border-white/20 text-white font-bold uppercase tracking-wider text-sm hover:border-[var(--orange)] hover:text-[var(--orange)] transition-colors rounded text-center"
              >
                Call (630) 555-0187
              </a>
            </div>
          </div>
        </div>

        <div className="h-1 bg-gradient-to-r from-[var(--orange)] via-[var(--orange-light)] to-transparent" />
      </section>

      {/* ═══ TRUST STATS ═══ */}
      <section className="bg-white border-b border-[var(--border)]">
        <div className="max-w-6xl mx-auto px-6 py-14">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-3xl md:text-4xl font-extrabold text-[var(--blue)]" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                  {s.value}
                </div>
                <div className="text-sm text-[var(--medium-gray)] mt-1 font-medium">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ SERVICES ═══ */}
      <section className="bg-[var(--light-gray)]">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--orange)] block mb-3">What We Do</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[var(--charcoal)]" style={{ fontFamily: "'Montserrat', sans-serif" }}>
              Our Services
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service.title}
                className="bg-white rounded-lg p-8 border border-[var(--border)] hover:shadow-xl hover:border-[var(--orange)]/30 transition-all duration-300 group"
              >
                <div className="text-4xl mb-5">{service.icon}</div>
                <h3 className="text-xl font-bold text-[var(--charcoal)] mb-3 group-hover:text-[var(--orange)] transition-colors" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                  {service.title}
                </h3>
                <p className="text-[var(--medium-gray)] leading-relaxed text-sm">{service.desc}</p>
                <Link
                  href="/services"
                  className="inline-block mt-5 text-sm font-bold text-[var(--orange)] uppercase tracking-wider hover:text-[var(--orange-light)] transition-colors"
                >
                  Learn More →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ WHY CHOOSE US ═══ */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--orange)] block mb-3">Why Reliable Home Pros</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[var(--charcoal)] mb-6" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                Your Home Deserves the Best
              </h2>
              <p className="text-[var(--medium-gray)] leading-relaxed mb-6">
                We started in a garage 20 years ago with one truck and a commitment to honest, quality work. Today our team of licensed technicians serves thousands of homeowners across the Chicago suburbs — and we still treat every job like it is our own home.
              </p>
              <div className="flex flex-col gap-4">
                {[
                  "Upfront pricing — no surprise charges, ever",
                  "Background-checked, licensed technicians",
                  "Same-day and emergency service available",
                  "100% satisfaction guarantee on every job",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <span className="text-[var(--orange)] mt-0.5 font-bold">✓</span>
                    <span className="text-sm text-[var(--charcoal)]">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-[var(--blue)] rounded-lg p-10 text-center">
              <div className="text-6xl mb-6">🏠</div>
              <h3 className="text-2xl font-extrabold text-white mb-3" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                Serving Chicagoland Since 2005
              </h3>
              <p className="text-white/50 text-sm leading-relaxed mb-6">
                From Naperville to Schaumburg, Aurora to Oak Brook — we are your neighbors and your trusted home service team.
              </p>
              <Link
                href="/about"
                className="inline-block px-6 py-3 border-2 border-[var(--orange)] text-[var(--orange)] font-bold text-sm uppercase tracking-wider hover:bg-[var(--orange)] hover:text-white transition-colors rounded"
              >
                Our Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FEATURED REVIEWS ═══ */}
      <section className="bg-[var(--light-gray)]">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--orange)] block mb-3">What Our Customers Say</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[var(--charcoal)]" style={{ fontFamily: "'Montserrat', sans-serif" }}>
              5-Star Reviews
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((r, i) => (
              <div key={i} className="bg-white rounded-lg p-8 border border-[var(--border)] hover:shadow-lg transition-shadow duration-300 flex flex-col">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: r.stars }).map((_, j) => (
                    <span key={j} className="text-[var(--orange)] text-lg">★</span>
                  ))}
                </div>
                <blockquote className="text-[var(--charcoal)] leading-relaxed flex-1 italic text-sm">
                  &ldquo;{r.quote}&rdquo;
                </blockquote>
                <div className="mt-6 pt-5 border-t border-[var(--border)]">
                  <div className="font-bold text-[var(--charcoal)]">{r.name}</div>
                  <div className="text-xs text-[var(--medium-gray)] mt-0.5">{r.location}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CTA BANNER ═══ */}
      <section className="bg-[var(--blue)] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--orange)]/10 to-transparent" />
        <div className="relative max-w-6xl mx-auto px-6 py-20 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4" style={{ fontFamily: "'Montserrat', sans-serif" }}>
            Need Help Now? We&apos;re Ready.
          </h2>
          <p className="text-white/50 text-lg mb-8 max-w-xl mx-auto">
            Whether it is a midnight emergency or a weekend project, our team is standing by. Call or book online — we will take care of the rest.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-8 py-4 bg-[var(--orange)] text-white font-bold uppercase tracking-wider text-sm hover:bg-[var(--orange-light)] transition-colors rounded"
            >
              Request Service
            </Link>
            <a
              href="tel:+16305550187"
              className="px-8 py-4 border-2 border-white/20 text-white font-bold uppercase tracking-wider text-sm hover:border-[var(--orange)] hover:text-[var(--orange)] transition-colors rounded"
            >
              (630) 555-0187
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
