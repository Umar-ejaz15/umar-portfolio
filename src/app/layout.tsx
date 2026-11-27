import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/motion/SmoothScroll";
import { ScrollProgress } from "@/components/motion/Fx";
import { profile } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL("https://umerejaz.vercel.app"),
  title: {
    default: "Umer Ejaz | Next.js & MERN developer",
    template: "%s | Umer Ejaz",
  },
  description: profile.pitch,
  openGraph: {
    title: "Umer Ejaz | Next.js & MERN developer",
    description: profile.pitch,
    images: ["/projects/zp-battle-zone/cover.jpg"],
    type: "website",
  },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = { themeColor: "#ffffff" };


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-blue focus:px-3 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <ScrollProgress />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
