import Link from "next/link";

export const metadata = {
  title: "Service Areas | Reliable Home Pros — Chicago Suburbs Coverage",
  description: "Reliable Home Pros serves Naperville, Aurora, Wheaton, Downers Grove, and communities across the western Chicago suburbs. Same-day service available.",
};

const areas = [
  { name: "Naperville", note: "Our home base — fastest response times" },
  { name: "Aurora" },
  { name: "Wheaton" },
  { name: "Downers Grove" },
  { name: "Glen Ellyn" },
  { name: "Lisle" },
  { name: "Lombard" },
  { name: "Bolingbrook" },
  { name: "Plainfield" },
  { name: "Oswego" },
  { name: "Warrenville" },
  { name: "Winfield" },
  { name: "West Chicago" },
  { name: "Batavia" },
  { name: "Geneva" },
  { name: "St. Charles" },
  { name: "Oak Brook" },
  { name: "Hinsdale" },
  { name: "Schaumburg" },
  { name: "Elmhurst" },
];

export default function ServiceAreasPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-[var(--blue)] py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--orange)] block mb-3">Where We Work</span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white" style={{ fontFamily: "'Montserrat', sans-serif" }}>
            Service Areas
          </h1>
          <p className="text-white/50 mt-4 max-w-xl mx-auto">
            Proudly serving homeowners across the western Chicago suburbs. If you are in our area, we are just a phone call away.
          </p>
        </div>
        <div className="h-1 bg-gradient-to-r from-transparent via-[var(--orange)] to-transparent mt-16 max-w-md mx-auto" />
      </section>

      {/* Service Areas Grid */}
      <section className="bg-[var(--light-gray)]">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-extrabold text-[var(--charcoal)] mb-4" style={{ fontFamily: "'Montserrat', sans-serif" }}>
              Communities We Serve
            </h2>
            <p className="text-[var(--medium-gray)] max-w-lg mx-auto">
              We provide plumbing, electrical, and HVAC services throughout DuPage, Kane, Will, and western Cook counties.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {areas.map((area) => (
              <div
                key={area.name}
                className="bg-white rounded-lg p-5 border border-[var(--border)] hover:border-[var(--orange)]/30 hover:shadow-md transition-all duration-300 text-center"
              >
                <div className="font-bold text-[var(--charcoal)] text-sm">{area.name}, IL</div>
                {area.note && (
                  <div className="text-xs text-[var(--orange)] font-medium mt-1">{area.note}</div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-12 text-center text-sm text-[var(--medium-gray)]">
            Do not see your town listed? Call us — we may still be able to help. <a href="tel:+16305550187" className="text-[var(--orange)] font-semibold hover:text-[var(--orange-light)] transition-colors">(630) 555-0187</a>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-extrabold text-[var(--charcoal)]" style={{ fontFamily: "'Montserrat', sans-serif" }}>
              Find Us
            </h2>
          </div>
          <div className="rounded-lg overflow-hidden border border-[var(--border)] shadow-sm">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d190255.54862068!2d-88.25!3d41.75!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x880e57a7f4000001%3A0x5c0e76e4f29cbb69!2sNaperville%2C%20IL!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Service Area Map"
            />
          </div>
        </div>
      </section>

      {/* Community Commitment */}
      <section className="bg-[var(--light-gray)]">
        <div className="max-w-4xl mx-auto px-6 py-20 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--orange)] block mb-3">Local Commitment</span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-[var(--charcoal)] mb-6" style={{ fontFamily: "'Montserrat', sans-serif" }}>
            Your Neighbors, Your Home Service Team
          </h2>
          <p className="text-[var(--medium-gray)] leading-relaxed max-w-2xl mx-auto">
            We are not a national franchise — we are your neighbors. Our technicians live in the communities they serve. We sponsor local Little League teams, donate to the Naperville Food Pantry, and show up every day with the goal of making our corner of Chicagoland a better place to live. When you choose Reliable Home Pros, you are supporting a local family business.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[var(--blue)] py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-4" style={{ fontFamily: "'Montserrat', sans-serif" }}>
            In Our Service Area? Let&apos;s Get Started.
          </h2>
          <p className="text-white/50 mb-8">Request service online or call us for same-day availability.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-block px-8 py-4 bg-[var(--orange)] text-white font-bold uppercase tracking-wider text-sm hover:bg-[var(--orange-light)] transition-colors rounded"
            >
              Request Service
            </Link>
            <a
              href="tel:+16305550187"
              className="inline-block px-8 py-4 border-2 border-white/20 text-white font-bold uppercase tracking-wider text-sm hover:border-[var(--orange)] hover:text-[var(--orange)] transition-colors rounded"
            >
              (630) 555-0187
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
