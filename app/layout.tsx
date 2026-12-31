import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MotionRoot } from "@/components/ui/Motion";
import { site } from "@/config/site";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-jakarta",
  display: "swap",
});

const title = "Formation SAP MM en ligne, 13 semaines | Salama Rhilam";
const description =
  "Programme SAP MM pratique, en direct et en français, avec Salama Rhilam, consultant SAP certifié à Montréal. Projet intégrateur, portfolio et 6 participants maximum.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: "Programme SAP MM", locale: "fr_CA", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={jakarta.variable} data-scroll-behavior="smooth">
      <body>
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        <a
          href="#contenu"
          className="sr-only z-60 rounded-control bg-ink px-5 py-3 font-bold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Aller au contenu
        </a>
        <MotionRoot>
          <Header />
          <main id="contenu">{children}</main>
          <Footer />
        </MotionRoot>
      </body>
    </html>
  );
}
