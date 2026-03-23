import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[var(--charcoal)] text-white/60 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="mb-4">
              <span className="text-xl font-extrabold text-white" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                Reliable <span className="text-[var(--orange)]">Home Pros</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed">
              Licensed & insured home service experts proudly serving the Chicago suburbs since 2005.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Services</h4>
            <div className="flex flex-col gap-2 text-sm">
              <Link href="/services" className="hover:text-[var(--orange)] transition-colors">Plumbing</Link>
              <Link href="/services" className="hover:text-[var(--orange)] transition-colors">Electrical</Link>
              <Link href="/services" className="hover:text-[var(--orange)] transition-colors">HVAC</Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2 text-sm">
              <Link href="/about" className="hover:text-[var(--orange)] transition-colors">About Us</Link>
              <Link href="/reviews" className="hover:text-[var(--orange)] transition-colors">Reviews</Link>
              <Link href="/service-areas" className="hover:text-[var(--orange)] transition-colors">Service Areas</Link>
              <Link href="/contact" className="hover:text-[var(--orange)] transition-colors">Contact</Link>
              <Link href="/privacy-policy" className="hover:text-[var(--orange)] transition-colors">Privacy Policy</Link>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Contact</h4>
            <div className="flex flex-col gap-2 text-sm">
              <p>742 Industrial Pkwy, Suite 100</p>
              <p>Naperville, IL 60540</p>
              <a href="tel:+16305550187" className="text-[var(--orange)] hover:text-[var(--orange-light)] font-semibold transition-colors">
                (630) 555-0187
              </a>
              <a href="mailto:info@reliablehomepros.com" className="hover:text-[var(--orange)] transition-colors">
                info@reliablehomepros.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/40">
          <p>&copy; {new Date().getFullYear()} Reliable Home Pros. All rights reserved.</p>
          <p>This is a demo website. Not a real business.</p>
        </div>
      </div>
    </footer>
  );
}
