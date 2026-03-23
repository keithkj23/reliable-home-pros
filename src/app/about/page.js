import Link from "next/link";

export const metadata = {
  title: "About Us | Reliable Home Pros — Serving Chicago Suburbs Since 2005",
  description: "Family-owned home service company with 20+ years of experience. Licensed, bonded, and insured plumbing, electrical, and HVAC in the Chicago suburbs.",
};

const values = [
  {
    icon: "💰",
    title: "Honest Pricing",
    desc: "We provide upfront, written quotes before starting any work. No hidden fees, no surprise charges — the price we quote is the price you pay.",
  },
  {
    icon: "⏰",
    title: "On-Time Arrival",
    desc: "We respect your time. Our technicians arrive within the scheduled window, and we call ahead if anything changes. Your time matters to us.",
  },
  {
    icon: "🧹",
    title: "Clean Workmanship",
    desc: "We treat your home like our own. Drop cloths go down, boots come off, and the work area is left cleaner than we found it. Every single time.",
  },
  {
    icon: "✅",
    title: "Satisfaction Guarantee",
    desc: "If you are not happy with our work, we will come back and make it right at no additional cost. That is our promise to every customer.",
  },
];

const certifications = [
  "Illinois Plumbing License #058-123456",
  "Illinois Electrical Contractor License #EC-789012",
  "EPA Section 608 Certified (HVAC)",
  "BBB Accredited Business — A+ Rating",
  "Fully Bonded & Insured — $2M Liability Coverage",
  "OSHA 30-Hour Safety Certified Team",
];

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-[var(--blue)] py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--orange)] block mb-3">Who We Are</span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white" style={{ fontFamily: "'Montserrat', sans-serif" }}>
            About Us
          </h1>
          <p className="text-white/50 mt-4 max-w-xl mx-auto">
            A family-owned team built on hard work, honest pricing, and a commitment to doing the job right the first time.
          </p>
        </div>
        <div className="h-1 bg-gradient-to-r from-transparent via-[var(--orange)] to-transparent mt-16 max-w-md mx-auto" />
      </section>

      {/* Company Story */}
      <section className="bg-white">
        <div className="max-w-4xl mx-auto px-6 py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-[var(--charcoal)] mb-6" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                From One Truck to a Full Team
              </h2>
              <p className="text-[var(--medium-gray)] leading-relaxed mb-4">
                Reliable Home Pros started in 2005 when founder Tom Brennan — a third-generation plumber — decided to bet on himself. Armed with a used work van, a toolkit, and a reputation for honest work, he began serving homeowners across Naperville and the surrounding suburbs.
              </p>
              <p className="text-[var(--medium-gray)] leading-relaxed mb-4">
                Word spread quickly. Within three years, Tom brought on electricians and HVAC technicians who shared his values: show up on time, price it fairly, and never cut corners. Today, our team of 18 licensed technicians handles over 3,000 service calls a year.
              </p>
              <p className="text-[var(--medium-gray)] leading-relaxed">
                We are still family-owned, still based in Naperville, and still answer the phone ourselves. When you call Reliable Home Pros, you are not getting a call center — you are getting your neighbors.
              </p>
            </div>
            <div className="bg-[var(--blue)] rounded-lg p-10 text-center">
              <div className="text-6xl mb-6">🛠️</div>
              <h3 className="text-2xl font-extrabold text-white mb-3" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                Est. 2005
              </h3>
              <p className="text-white/50 text-sm leading-relaxed">
                20 years of serving Chicago-area homeowners with integrity, skill, and a handshake you can count on.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[var(--light-gray)]">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--orange)] block mb-3">Our Values</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[var(--charcoal)]" style={{ fontFamily: "'Montserrat', sans-serif" }}>
              What We Stand For
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((v) => (
              <div key={v.title} className="bg-white rounded-lg p-8 border border-[var(--border)] hover:shadow-lg transition-shadow duration-300">
                <div className="text-3xl mb-4">{v.icon}</div>
                <h3 className="text-lg font-bold text-[var(--charcoal)] mb-2" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                  {v.title}
                </h3>
                <p className="text-sm text-[var(--medium-gray)] leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="bg-white">
        <div className="max-w-4xl mx-auto px-6 py-20">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--orange)] block mb-3">Credentials</span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-[var(--charcoal)]" style={{ fontFamily: "'Montserrat', sans-serif" }}>
              Licensing & Certifications
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {certifications.map((cert) => (
              <div key={cert} className="flex items-start gap-3 p-4 rounded-lg bg-[var(--light-gray)] border border-[var(--border)]">
                <span className="text-[var(--orange)] font-bold mt-0.5">✓</span>
                <span className="text-sm text-[var(--charcoal)]">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[var(--blue)] py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-4" style={{ fontFamily: "'Montserrat', sans-serif" }}>
            Ready to See the Difference?
          </h2>
          <p className="text-white/50 mb-8">Experience what honest, reliable home service feels like. Reach out today.</p>
          <Link
            href="/contact"
            className="inline-block px-8 py-4 bg-[var(--orange)] text-white font-bold uppercase tracking-wider text-sm hover:bg-[var(--orange-light)] transition-colors rounded"
          >
            Contact Us Today
          </Link>
        </div>
      </section>
    </>
  );
}
