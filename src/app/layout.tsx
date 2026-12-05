import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Instrument_Serif } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Loader from "@/components/Loader";
import { preload } from "react-dom";
import SmoothScroll from "@/components/motion/SmoothScroll";
import { ScrollProgress } from "@/components/motion/Fx";
import CursorGlow from "@/components/motion/CursorGlow";
import PageFlipVeil from "@/components/motion/PageFlipVeil";
import AskUmer from "@/components/AskUmer";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, JsonLd, KEYWORDS, SITE_NAME, SITE_URL, siteJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: DEFAULT_TITLE, template: "%s | Umer Ejaz" },
  description: DEFAULT_DESCRIPTION,
  keywords: KEYWORDS,
  applicationName: "Umer Ejaz Portfolio",
  authors: [{ name: "Umer Ejaz", url: SITE_URL }],
  creator: "Umer Ejaz",
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "en_US", url: "/", siteName: SITE_NAME, title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION },
  twitter: { card: "summary_large_image", title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  verification: {
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
      ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
      : {}),
    ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { other: { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } }
      : {}),
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: [{ url: "/favicon.ico" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  category: "technology",
};

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const viewport: Viewport = { themeColor: "#f9fafd" };


export default function RootLayout({ children }: { children: React.ReactNode }) {
  // the hero portrait is the first thing the loader needs
  preload("/tex/events/profile-photo.webp", { as: "image", fetchPriority: "high" });
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable} ${instrumentSerif.variable}`}>
      <body>
        <noscript>
          <style>{"#boot-loader{display:none}"}</style>
        </noscript>
        <Loader />
        <JsonLd data={siteJsonLd()} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-blue focus:px-3 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <ScrollProgress />
        <CursorGlow />
        <PageFlipVeil />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <AskUmer />
      </body>
    </html>
  );
}
