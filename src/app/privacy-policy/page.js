export const metadata = {
  title: "Privacy Policy | Reliable Home Pros",
  description: "Privacy policy for Reliable Home Pros. Learn how we handle your personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="bg-[var(--blue)] py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white" style={{ fontFamily: "'Montserrat', sans-serif" }}>
            Privacy Policy
          </h1>
          <p className="text-white/50 mt-4">Last updated: January 2026</p>
        </div>
      </section>

      <section className="bg-white">
        <div className="max-w-3xl mx-auto px-6 py-20">
          <div className="prose prose-sm max-w-none text-[var(--medium-gray)] leading-relaxed flex flex-col gap-8">
            <div>
              <h2 className="text-xl font-extrabold text-[var(--charcoal)] mb-3" style={{ fontFamily: "'Montserrat', sans-serif" }}>Information We Collect</h2>
              <p>When you use our contact or service request form, we collect the information you voluntarily provide, including your name, email address, phone number, and a description of the service you need. We do not collect information automatically through cookies or tracking scripts beyond what is necessary for basic site functionality.</p>
            </div>

            <div>
              <h2 className="text-xl font-extrabold text-[var(--charcoal)] mb-3" style={{ fontFamily: "'Montserrat', sans-serif" }}>How We Use Your Information</h2>
              <p>The information you submit through our forms is used solely for the purpose of responding to your inquiry or scheduling a service appointment. We do not sell, trade, or share your personal information with third parties for marketing purposes.</p>
            </div>

            <div>
              <h2 className="text-xl font-extrabold text-[var(--charcoal)] mb-3" style={{ fontFamily: "'Montserrat', sans-serif" }}>Data Storage</h2>
              <p>This website currently operates with a frontend-only contact form. Form submissions are not stored in a database at this time. When backend functionality is implemented, all data will be handled securely and in accordance with applicable data protection regulations.</p>
            </div>

            <div>
              <h2 className="text-xl font-extrabold text-[var(--charcoal)] mb-3" style={{ fontFamily: "'Montserrat', sans-serif" }}>Third-Party Services</h2>
              <p>This website embeds Google Maps to display our service area and office location. Google may collect usage data in accordance with their own privacy policy. We recommend reviewing Google&apos;s Privacy Policy for details on their data practices.</p>
            </div>

            <div>
              <h2 className="text-xl font-extrabold text-[var(--charcoal)] mb-3" style={{ fontFamily: "'Montserrat', sans-serif" }}>Cookies</h2>
              <p>This website does not use cookies for tracking or advertising purposes. Basic cookies may be used by our hosting provider (Vercel) for essential site functionality such as performance optimization and security.</p>
            </div>

            <div>
              <h2 className="text-xl font-extrabold text-[var(--charcoal)] mb-3" style={{ fontFamily: "'Montserrat', sans-serif" }}>Contact Us</h2>
              <p>If you have questions about this privacy policy or how your data is handled, please contact us at <a href="mailto:info@reliablehomepros.com" className="text-[var(--orange)] hover:text-[var(--orange-light)] transition-colors">info@reliablehomepros.com</a> or call <a href="tel:+16305550187" className="text-[var(--orange)] hover:text-[var(--orange-light)] transition-colors">(630) 555-0187</a>.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
