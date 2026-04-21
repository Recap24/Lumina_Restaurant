import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: {
    default: "Lumina Restaurant | Fine Dining Elevated",
    template: "%s | Lumina Restaurant"
  },
  description: "Experience fine dining elevated with seasonal, locally-sourced ingredients at Lumina. Award-winning cuisine, exceptional ambiance.",
  keywords: ["fine dining", "upscale restaurant", "modern cuisine", "seasonal menu", "luxury dining"],
  authors: [{ name: "Lumina Culinary Team" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://luminarestaurant.com",
    siteName: "Lumina",
    images: [{
      url: "/images/og-image.png",
      width: 1200,
      height: 630,
      alt: "Lumina Restaurant - Fine Dining Elevated"
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lumina Restaurant | Fine Dining Elevated",
    description: "Experience the pinnacle of culinary art and ambiance.",
    images: ["/images/og-image.png"],
  },
  metadataBase: new URL("https://luminarestaurant.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: 'Lumina',
    image: 'https://luminarestaurant.com/images/hero.png',
    '@id': 'https://luminarestaurant.com',
    url: 'https://luminarestaurant.com',
    telephone: '+12125550199',
    priceRange: '$$$',
    menu: 'https://luminarestaurant.com/menu',
    servesCuisine: 'Modern Fine Dining',
    acceptsReservations: 'True',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '123 Culinary Avenue',
      addressLocality: 'New York',
      addressRegion: 'NY',
      postalCode: '10001',
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 40.7128,
      longitude: -74.006,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '17:00',
        closes: '23:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Sunday',
        opens: '12:00',
        closes: '21:00',
      },
    ],
  };

  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${inter.variable} ${playfair.variable}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        <main style={{ minHeight: '100vh' }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
