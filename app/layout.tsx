import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { siteConfig } from "@/lib/siteConfig";
import { getBrandAsset } from "@/lib/brand";
import { services } from "@/lib/services";
import Providers from "@/app/providers";
import NavBar from "@/components/nav-bar";
import TabBar from "@/components/tab-bar";
import WhatsAppFab from "@/components/whatsapp-fab";
import SiteFooter from "@/components/site-footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  alternates: { canonical: "/" },
  verification: { google: "1CjQLeS7Z7jUwTeleuB-rvgN8ng9WjS3hOE6l6dHxzc" },
  title: {
    default: "Crestline Cleaning Services | Professional Cleaning in Mombasa",
    template: "%s | Crestline Cleaning Services",
  },
  description:
    "Dependable residential and commercial cleaning in Mombasa — sofa, carpet, mattress, house and office cleaning with careful workmanship and transparent quotations. Cleaner Spaces, Healthier Environments.",
  keywords: [
    "cleaning services in Mombasa",
    "sofa cleaning in Mombasa",
    "carpet cleaning in Mombasa",
    "mattress cleaning in Mombasa",
    "house cleaning in Mombasa",
    "deep cleaning services Mombasa",
    "office cleaning Mombasa",
    "Airbnb cleaning Mombasa",
    "post-construction cleaning Mombasa",
    "professional cleaners in Mombasa",
  ],
  icons: {
    icon: [{ url: "/icon.png", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: "Crestline Cleaning Services | Professional Cleaning in Mombasa",
    description:
      "Professional cleaning. A difference you can feel. Residential and commercial cleaning in Mombasa with transparent quotations.",
    url: siteConfig.siteUrl,
    locale: "en_KE",
    images: [
      {
        url: "/images/hero-living.jpg",
        width: 2848,
        height: 1600,
        alt: "A bright, well-kept living room in a coastal Mombasa home",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Crestline Cleaning Services | Professional Cleaning in Mombasa",
    description:
      "Professional cleaning. A difference you can feel. Residential and commercial cleaning in Mombasa with transparent quotations.",
    images: ["/images/hero-living.jpg"],
  },
};

/** LocalBusiness structured data — no ratings, prices, coordinates or street address. */
function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteConfig.name,
    parentOrganization: {
      "@type": "Organization",
      name: siteConfig.parentCompany,
      url: `https://${siteConfig.website}`,
    },
    email: siteConfig.email,
    telephone: siteConfig.phone,
    url: siteConfig.siteUrl,
    areaServed: [
      { "@type": "City", name: "Mombasa, Kenya" },
      { "@type": "Place", name: "Kisauni, Mombasa, Kenya" },
      { "@type": "Place", name: "Bamburi, Mombasa, Kenya" },
      { "@type": "Place", name: "Nyali, Mombasa, Kenya" },
      { "@type": "Place", name: "Shanzu, Mombasa, Kenya" },
      { "@type": "Place", name: "Mtwapa, Mombasa, Kenya" },
      { "@type": "Place", name: "Mombasa Island, Kenya" },
      { "@type": "Place", name: "Likoni, Mombasa, Kenya" },
      { "@type": "Place", name: "Kizingo, Mombasa, Kenya" },
      { "@type": "Place", name: "Changamwe, Mombasa, Kenya" },
      { "@type": "Place", name: "Mikindani, Mombasa, Kenya" },
      { "@type": "Place", name: "Tudor, Mombasa, Kenya" },
      { "@type": "Place", name: "Jomvu Kuu, Mombasa, Kenya" },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "https://schema.org/Monday",
          "https://schema.org/Tuesday",
          "https://schema.org/Wednesday",
          "https://schema.org/Thursday",
          "https://schema.org/Friday",
          "https://schema.org/Saturday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    slogan: siteConfig.tagline,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Cleaning services",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.name,
        },
      })),
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const logo = getBrandAsset("crestline-logo.png");

  return (
    <html lang="en" className={`${inter.variable}`} style={{ colorScheme: "light dark" }}>
      <body className="flex min-h-screen flex-col">
        <Providers>
          <a href="#main-content" className="skip-link">
            Skip to content
          </a>
          <NavBar hasLogo={logo.exists} />
          <main id="main-content" className="flex-1 pb-tab-safe">
            {children}
          </main>
          <SiteFooter logo={logo} />
          <TabBar />
          <WhatsAppFab />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd()) }}
          />
          <SpeedInsights />
        </Providers>
      </body>
    </html>
  );
}
