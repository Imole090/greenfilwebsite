import type { Metadata, Viewport } from "next";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/instrument-sans";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { company } from "@/lib/content";

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: { default: "Greenfil Services Limited | Biodigesters, sewage treatment and biogas plants", template: "%s | Greenfil Services Limited" },
  description: "Greenfil designs, installs and maintains biodigesters, sewage treatment systems and biogas plants for homes, estates, businesses and institutions in Lagos, Ogun and Osun.",
  openGraph: {
    type: "website", siteName: company.name, locale: "en_NG",
    title: "Greenfil Services Limited: renewable energy for all",
    description: "Biodigesters, sewage treatment and biogas plants for homes, estates and businesses.",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Greenfil biodigester construction" }],
  },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#24603c", viewportFit: "cover", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: company.name,
  alternateName: company.alsoOperatingAs,
  url: company.url,
  logo: `${company.url}/images/brand/greenfil-logo.png`,
  image: `${company.url}/og.jpg`,
  email: company.email,
  telephone: company.phones[0],
  slogan: company.tagline,
  openingHours: "Mo-Su 00:00-23:59",
  address: { "@type": "PostalAddress", streetAddress: "1A, Aderonke Elegbede Street, off Yetkem Road, Ajasa Command, Ipaja", addressLocality: "Lagos", addressCountry: "NG" },
  areaServed: ["Lagos", "Ogun", "Osun"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG">
      <body className="flex min-h-svh flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:bg-white focus:px-4 focus:py-3">Skip to content</a>
        <Header />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
