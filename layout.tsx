import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import CursorGlow from "@/components/CursorGlow";
import ScrollProgress from "@/components/ScrollProgress";
import WhatsAppButton from "@/components/WhatsAppButton";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = "https://www.jevelbyvinza.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "JEVEL by VINZA — Fine Jewelry & Diamonds",
    template: "%s | JEVEL by VINZA",
  },
  description:
    "JEVEL by VINZA crafts fine diamond rings, wedding sets, necklaces, bracelets and luxury watches. Discover jewelry cut for a lifetime.",
  keywords: [
    "luxury jewelry",
    "diamond rings",
    "wedding jewelry",
    "fine jewelry brand",
    "luxury watches",
    "JEVEL by VINZA",
  ],
  openGraph: {
    title: "JEVEL by VINZA — Fine Jewelry & Diamonds",
    description:
      "Discover diamond rings, wedding collections, necklaces, bracelets and luxury watches crafted by JEVEL by VINZA.",
    url: siteUrl,
    siteName: "JEVEL by VINZA",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "JEVEL by VINZA — Fine Jewelry & Diamonds",
    description:
      "Diamond rings, wedding collections, necklaces, bracelets and luxury watches.",
    images: ["/og-image.jpg"],
  },
  alternates: { canonical: siteUrl },
  robots: { index: true, follow: true },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "JewelryStore",
  name: "JEVEL by VINZA",
  url: siteUrl,
  logo: `${siteUrl}/logo.png`,
  sameAs: [
    "https://www.instagram.com/jevelbyvinza",
    "https://www.facebook.com/jevelbyvinza",
  ],
  description:
    "Fine jewelry house crafting diamond rings, wedding collections, necklaces, bracelets and luxury watches.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body className="luxury-cursor-active antialiased">
        <ScrollProgress />
        <CursorGlow />
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
