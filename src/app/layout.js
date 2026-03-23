import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Reliable Home Pros | Chicago Plumbing, Electrical & HVAC Services",
  description: "Trusted home service experts in the Chicago suburbs. Licensed & insured plumbing, electrical, and HVAC. Same-day service available. Call (630) 555-0187.",
  keywords: "plumber Chicago, electrician Naperville, HVAC repair, home services Chicago suburbs",
  openGraph: {
    title: "Reliable Home Pros — Chicago Home Service Experts",
    description: "Licensed & insured plumbing, electrical, and HVAC services for the Chicago suburbs. Same-day service available.",
    url: "https://reliable-home-pros.vercel.app",
    siteName: "Reliable Home Pros",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "HomeAndConstructionBusiness",
              "name": "Reliable Home Pros",
              "description": "Licensed & insured plumbing, electrical, and HVAC services serving the Chicago suburbs.",
              "url": "https://reliable-home-pros.vercel.app",
              "telephone": "+1-630-555-0187",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "742 Industrial Pkwy, Suite 100",
                "addressLocality": "Naperville",
                "addressRegion": "IL",
                "postalCode": "60540",
                "addressCountry": "US"
              },
              "openingHours": ["Mo-Fr 07:00-18:00", "Sa 08:00-14:00"],
              "areaServed": "Chicago Suburbs, IL",
              "priceRange": "$$"
            })
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
