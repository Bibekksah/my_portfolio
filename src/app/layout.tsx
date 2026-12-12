import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { DeferredEffects } from "@/components/DeferredEffects";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { profile } from "@/data/profile";
import { pages } from "@/lib/seo";
import { getSiteUrl } from "@/lib/site-url";
import "lenis/dist/lenis.css";
import "./globals.scss";

const displayFont = Space_Grotesk({ variable: "--font-display", subsets: ["latin"], display: "swap" });
const bodyFont = Inter({ variable: "--font-body", subsets: ["latin"], display: "swap" });
const monoFont = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"], display: "swap", preload: false });
const googleVerification = process.env.GOOGLE_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: { default: pages.home.title, template: `%s | ${profile.name}` },
  description: pages.home.description,
  applicationName: `${profile.name} Portfolio`,
  authors: [{ name: profile.name, url: pages.about.path }],
  ...(googleVerification && { verification: { google: googleVerification } }),
};

export const viewport: Viewport = {
<<<<<<< HEAD
<<<<<<< HEAD
  themeColor: "#0d120e",
  colorScheme: "dark light",
=======
  themeColor: "#080808",
  colorScheme: "dark",
>>>>>>> 24b6454d (this is for testing portfolio)
=======
  themeColor: "#0d120e",
  colorScheme: "dark light",
>>>>>>> 7fd6dc2b (This is my portfolio)
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable}`}
    >
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        {children}
        <Footer />
        <DeferredEffects />
      </body>
    </html>
  );
}
