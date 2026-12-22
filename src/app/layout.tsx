import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Orbitron, Oxanium } from "next/font/google";
import { AppProviders } from "@/components/providers/app-providers";
import "./globals.css";

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  weight: ["500", "600", "700", "800", "900"],
  display: "swap",
});

const oxanium = Oxanium({
  subsets: ["latin"],
  variable: "--font-oxanium",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Hack With DYPTC 2027 — Avengers Edition",
    template: "%s | Hack With DYPTC 2027",
  },
  description:
    "National-level Agentic AI Hackathon organized by E-Cell DYPTC at D. Y. Patil Technical Campus, Talsande, Kolhapur, Maharashtra, India. Grand Finale: 19–20 February 2027 (28 Hours). Unofficial fan-inspired creative theme; not affiliated with Marvel.",
  keywords: [
    "Hack With DYPTC 2027",
    "Agentic AI Hackathon",
    "E-Cell DYPTC",
    "D. Y. Patil Technical Campus",
    "Kolhapur Hackathon",
    "National Hackathon India",
  ],
};

export const viewport: Viewport = {
  themeColor: "#050610",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${orbitron.variable} ${oxanium.variable} ${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-cosmic-black font-sans text-platinum-white antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-md focus:bg-metallic-gold focus:px-4 focus:py-2 focus:font-heading focus:text-xs focus:font-bold focus:text-cosmic-black"
        >
          Skip to main content
        </a>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
