import type { Metadata } from "next";
import { Suspense } from "react";
import { Instrument_Serif, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import Navbar from "@/Components/Navbar";
import SiteFx from "@/Components/SiteFx";
import DetailChrome from "@/Components/DetailChrome";
import { GlassTransition } from "@/Components/GlassTransition";
import "./globals.css";
import "./reference.css";
import "./site.css";

const grotesk = Space_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-grotesk", display: "swap" });
const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-jetbrains", display: "swap" });

export const metadata: Metadata = {
  title: {
    default: "Raj Barmaiya – Backend Software Development Engineer",
    template: "%s – Raj Barmaiya",
  },
  description: "Portfolio of Raj Barmaiya, a Mumbai-based backend engineer building payments, APIs, microservices and e-commerce systems.",
};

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
