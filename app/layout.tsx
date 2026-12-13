import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Instrument_Serif, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import Navbar from "@/Components/Navbar";
import SiteFx from "@/Components/SiteFx";
import DetailChrome from "@/Components/DetailChrome";
import { GlassTransition } from "@/Components/GlassTransition";
import { seo } from "@/app/portfolio-data";
import "./globals.css";
import "./reference.css";
import "./site.css";

const grotesk = Space_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-grotesk", display: "swap" });
const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-jetbrains", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(seo.url),
  title: {
    default: `${seo.name} – ${seo.jobTitle}`,
    template: `%s – ${seo.name}`,
  },
  description: seo.description,
  applicationName: seo.siteName,
  authors: [{ name: seo.name, url: seo.url }],
  creator: seo.name,
  publisher: seo.name,
  keywords: seo.keywords,
  category: "technology",
  formatDetection: { email: false, address: false, telephone: false },
  openGraph: {
    type: "profile",
    firstName: seo.givenName,
    lastName: seo.familyName,
    siteName: seo.siteName,
    locale: seo.locale,
    url: "/",
    title: `${seo.name} – ${seo.jobTitle}`,
    description: seo.description,
  },
  twitter: { card: "summary_large_image", title: `${seo.name} – ${seo.jobTitle}`, description: seo.description },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  // Paste the Google Search Console HTML-tag token here once the property is created.
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } : undefined,
};

export const viewport: Viewport = { themeColor: seo.themeColor };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${grotesk.variable} ${instrument.variable} ${jetbrains.variable}`} suppressHydrationWarning>
      <body>
        <GlassTransition>
          <SiteFx />
          <Suspense fallback={null}><Navbar /></Suspense>
          {children}
          <Suspense fallback={null}><DetailChrome /></Suspense>
        </GlassTransition>
      </body>
    </html>
  );
}
