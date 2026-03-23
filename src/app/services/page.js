import Link from "next/link";

export const metadata = {
  title: "Services | Reliable Home Pros — Plumbing, Electrical & HVAC",
  description: "Professional plumbing, electrical, and HVAC services in the Chicago suburbs. Emergency plumber, electrician, and AC repair. Licensed & insured.",
};

const services = [
  {
    icon: "🔧",
    title: "Plumbing",
    subtitle: "Fast, Reliable Plumbing Solutions",
    items: [
      { name: "Drain Cleaning & Unclogging", desc: "Stubborn clogs in sinks, tubs, and floor drains cleared fast with professional-grade equipment." },
      { name: "Water Heater Repair & Installation", desc: "Tank and tankless water heater service. Same-day repair and next-day installation available." },
      { name: "Leak Detection & Repair", desc: "Pinpoint hidden leaks behind walls, under slabs, and in crawl spaces — before they cause major damage." },
      { name: "Sewer Line Service", desc: "Camera inspection, trenchless repair, and full sewer line replacement for residential properties." },
      { name: "Fixture Installation", desc: "Faucets, toilets, garbage disposals, and more. Precision installation with a clean finish every time." },
      { name: "Sump Pump Service", desc: "Installation, repair, and battery backup systems to keep your basement dry year-round." },
    ],
  },
  {
    icon: "⚡",
    title: "Electrical",
    subtitle: "Safe, Code-Compliant Electrical Work",
    items: [
      { name: "Electrical Panel Upgrades", desc: "Upgrade from 100A to 200A panels to support modern electrical loads and keep your home safe." },
      { name: "Outlet & Switch Installation", desc: "New outlets, GFCI protection, USB outlets, and smart switches installed to code." },
      { name: "Lighting Installation", desc: "Recessed lighting, ceiling fans, under-cabinet lights, and outdoor security lighting." },
      { name: "Wiring & Rewiring", desc: "Knob-and-tube replacement, new circuit runs, and whole-home rewiring for older properties." },
      { name: "Generator Installation", desc: "Whole-home standby generators and transfer switches for uninterrupted power during outages." },
      { name: "EV Charger Installation", desc: "Level 2 home charging stations for Tesla, Rivian, and all major electric vehicles." },
    ],
  },
  {
    icon: "❄️",
    title: "HVAC",
    subtitle: "Year-Round Comfort Guaranteed",
    items: [
      { name: "AC Repair & Installation", desc: "Central air, ductless mini-splits, and heat pumps. Emergency AC repair available 7 days a week." },
      { name: "Furnace Repair & Installation", desc: "Gas and electric furnace service. We keep your family warm when Chicago winters hit hard." },
      { name: "Duct Cleaning & Sealing", desc: "Improve air quality and efficiency with professional ductwork cleaning and leak sealing." },
      { name: "Thermostat Installation", desc: "Smart thermostat setup (Nest, Ecobee, Honeywell) to save energy and improve comfort." },
      { name: "Maintenance Plans", desc: "Annual tune-ups for heating and cooling systems to prevent breakdowns and extend equipment life." },
      { name: "Indoor Air Quality", desc: "Air purifiers, humidifiers, and filtration systems to keep your home healthy and comfortable." },
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-[var(--blue)] py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--orange)] block mb-3">What We Do</span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white" style={{ fontFamily: "'Montserrat', sans-serif" }}>
            Our Services
          </h1>
          <p className="text-white/50 mt-4 max-w-xl mx-auto">
            From emergency repairs to planned upgrades, our licensed technicians deliver honest, quality work across three core trades.
          </p>
        </div>
        <div className="h-1 bg-gradient-to-r from-transparent via-[var(--orange)] to-transparent mt-16 max-w-md mx-auto" />
      </section>

      {/* Services */}
      {services.map((service, idx) => (
        <section key={service.title} className={idx % 2 === 0 ? "bg-[var(--light-gray)]" : "bg-white"}>
          <div className="max-w-6xl mx-auto px-6 py-24">
            <div className="flex items-center gap-4 mb-3">
              <span className="text-4xl">{service.icon}</span>
              <div>
                <h2 className="text-3xl font-extrabold text-[var(--charcoal)]" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                  {service.title}
                </h2>
                <p className="text-[var(--orange)] font-semibold text-sm">{service.subtitle}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
              {service.items.map((item) => (
                <div key={item.name} className="p-6 rounded-lg border border-[var(--border)] bg-white hover:shadow-lg hover:border-[var(--orange)]/20 transition-all duration-300">
                  <h3 className="font-bold text-[var(--charcoal)] mb-2">{item.name}</h3>
                  <p className="text-sm text-[var(--medium-gray)] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="bg-[var(--blue)] py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-4" style={{ fontFamily: "'Montserrat', sans-serif" }}>
            Not Sure What You Need?
          </h2>
          <p className="text-white/50 mb-8 max-w-lg mx-auto">
            Call us or submit a service request. We will diagnose the problem and give you an upfront quote before any work begins.
          </p>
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
              Call (630) 555-0187
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
