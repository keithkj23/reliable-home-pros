"use client";
import { useState } from "react";
import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About Us" },
  { href: "/reviews", label: "Reviews" },
  { href: "/service-areas", label: "Service Areas" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[var(--blue)] border-b border-white/10">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-20">
        {/* Logo */}
        <Link href="/" className="flex flex-col leading-tight">
          <span className="text-xl font-extrabold tracking-wide text-white" style={{ fontFamily: "'Montserrat', sans-serif" }}>
            Reliable <span className="text-[var(--orange)]">Home Pros</span>
          </span>
          <span className="text-[10px] uppercase tracking-[0.25em] text-white/40 font-semibold">Plumbing &bull; Electrical &bull; HVAC</span>
        </Link>

        {/* Phone + Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-semibold text-white/70 hover:text-[var(--orange)] transition-colors duration-200 tracking-wide uppercase"
            >
              {l.label}
            </Link>
          ))}
          <a
            href="tel:+16305550187"
            className="ml-2 px-5 py-2.5 bg-[var(--orange)] text-white text-sm font-bold uppercase tracking-wider hover:bg-[var(--orange-light)] transition-colors rounded"
          >
            (630) 555-0187
          </a>
        </div>

        {/* Mobile menu button */}
        <button onClick={() => setOpen(!open)} className="md:hidden text-white p-2" aria-label="Toggle menu">
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? (
              <><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>
            ) : (
              <><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Nav */}
      {open && (
        <nav className="md:hidden bg-[var(--blue-light)] border-t border-white/10 px-6 py-4 flex flex-col gap-3">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-sm font-semibold text-white/80 hover:text-[var(--orange)] py-2 uppercase tracking-wide"
            >
              {l.label}
            </Link>
          ))}
          <a
            href="tel:+16305550187"
            onClick={() => setOpen(false)}
            className="mt-2 px-5 py-3 bg-[var(--orange)] text-white text-sm font-bold uppercase tracking-wider text-center rounded"
          >
            Call (630) 555-0187
          </a>
        </nav>
      )}
    </header>
  );
}
