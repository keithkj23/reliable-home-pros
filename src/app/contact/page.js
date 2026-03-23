"use client";
import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", date: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClass = "w-full px-4 py-3 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--orange)]/40 focus:border-[var(--orange)] transition-colors";

  return (
    <>
      {/* Header */}
      <section className="bg-[var(--blue)] py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--orange)] block mb-3">Get in Touch</span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white" style={{ fontFamily: "'Montserrat', sans-serif" }}>
            Request Service
          </h1>
          <p className="text-white/50 mt-4 max-w-xl mx-auto">
            Fill out the form below or call us directly. For emergencies, call now — we answer 24/7.
          </p>
        </div>
        <div className="h-1 bg-gradient-to-r from-transparent via-[var(--orange)] to-transparent mt-16 max-w-md mx-auto" />
      </section>

      {/* Emergency Banner */}
      <section className="bg-[var(--orange)]">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
          <span className="text-white font-bold text-sm uppercase tracking-wider">Emergency? Call Now — We Answer 24/7</span>
          <a
            href="tel:+16305550187"
            className="px-6 py-2 bg-white text-[var(--orange)] font-bold text-sm uppercase tracking-wider rounded hover:bg-[var(--light-gray)] transition-colors"
          >
            (630) 555-0187
          </a>
        </div>
      </section>

      {/* Contact Content */}
      <section className="bg-[var(--light-gray)]">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

            {/* Contact Form */}
            <div className="bg-white rounded-lg p-8 border border-[var(--border)] shadow-sm">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="text-5xl mb-4">✅</div>
                  <h3 className="text-2xl font-extrabold text-[var(--charcoal)] mb-2" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                    Request Received
                  </h3>
                  <p className="text-[var(--medium-gray)]">
                    Thank you! A member of our team will contact you shortly to confirm your appointment.
                  </p>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl font-extrabold text-[var(--charcoal)] mb-6" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                    Submit a Service Request
                  </h2>
                  <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        type="text" required placeholder="Full Name" value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className={inputClass}
                      />
                      <input
                        type="tel" required placeholder="Phone Number" value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                    <input
                      type="email" required placeholder="Email Address" value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className={inputClass}
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <select
                        value={form.service}
                        onChange={(e) => setForm({ ...form, service: e.target.value })}
                        className={inputClass}
                        required
                      >
                        <option value="">Select Service Type</option>
                        <option value="plumbing">Plumbing</option>
                        <option value="electrical">Electrical</option>
                        <option value="hvac">HVAC</option>
                        <option value="other">Other / Not Sure</option>
                      </select>
                      <input
                        type="text" placeholder="Preferred Date/Time" value={form.date}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                    <textarea
                      required placeholder="Describe the issue or service needed..." rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className={`${inputClass} resize-none`}
                    />
                    <button
                      type="submit"
                      className="w-full py-4 bg-[var(--orange)] text-white font-bold uppercase tracking-wider text-sm hover:bg-[var(--orange-light)] transition-colors rounded"
                    >
                      Submit Request
                    </button>
                    <p className="text-xs text-[var(--medium-gray)] text-center">
                      By submitting this form, you agree to our <a href="/privacy-policy" className="text-[var(--orange)] underline">Privacy Policy</a>. Submitting a request does not guarantee an appointment until confirmed by our team.
                    </p>
                  </form>
                </>
              )}
            </div>

            {/* Contact Info & Map */}
            <div className="flex flex-col gap-8">
              <div className="bg-white rounded-lg p-8 border border-[var(--border)]">
                <h3 className="text-xl font-extrabold text-[var(--charcoal)] mb-6" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                  Office Information
                </h3>
                <div className="flex flex-col gap-5">
                  <div className="flex items-start gap-4">
                    <span className="text-2xl">📍</span>
                    <div>
                      <div className="font-semibold text-[var(--charcoal)] text-sm">Address</div>
                      <div className="text-[var(--medium-gray)] text-sm">742 Industrial Pkwy, Suite 100<br />Naperville, IL 60540</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="text-2xl">📞</span>
                    <div>
                      <div className="font-semibold text-[var(--charcoal)] text-sm">Phone</div>
                      <a href="tel:+16305550187" className="text-[var(--orange)] font-semibold text-sm hover:text-[var(--orange-light)] transition-colors">
                        (630) 555-0187
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="text-2xl">✉️</span>
                    <div>
                      <div className="font-semibold text-[var(--charcoal)] text-sm">Email</div>
                      <a href="mailto:info@reliablehomepros.com" className="text-[var(--orange)] font-semibold text-sm hover:text-[var(--orange-light)] transition-colors">
                        info@reliablehomepros.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="text-2xl">🕐</span>
                    <div>
                      <div className="font-semibold text-[var(--charcoal)] text-sm">Hours</div>
                      <div className="text-[var(--medium-gray)] text-sm">
                        Monday – Friday: 7:00 AM – 6:00 PM<br />
                        Saturday: 8:00 AM – 2:00 PM<br />
                        Emergency service available 24/7
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-lg overflow-hidden border border-[var(--border)] shadow-sm">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d47645.123!2d-88.17!3d41.79!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x880e57a7f4000001%3A0x5c0e76e4f29cbb69!2sNaperville%2C%20IL!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                  width="100%"
                  height="280"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Office Location"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
