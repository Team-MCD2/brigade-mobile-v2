import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { siteConfig } from "@/lib/site-config";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "réparation téléphone",
    "réparation mobile",
    "réparation sur le lieu de travail",
    "écran cassé",
    "batterie",
    "réparation express",
  ],
  authors: [
    {
      name: "La Brigade Mobile",
      url: "https://labrigademobile.fr",
    },
  ],
  creator: "La Brigade Mobile",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    creator: "@labrigademobile",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased selection:bg-primary selection:text-primary-foreground min-h-screen flex flex-col`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "La Brigade Mobile",
              "image": "https://labrigademobile.fr/logo.png",
              "url": "https://labrigademobile.fr",
              "telephone": "0512345678",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "123 Avenue des Minimes",
                "addressLocality": "Toulouse",
                "postalCode": "31200",
                "addressCountry": "FR"
              },
              "priceRange": "€€"
            })
          }}
        />
        <SiteHeader />
          <main className="flex-1 pt-20">
            {children}
          </main>
          <SiteFooter />
          <Toaster />
      </body>
    </html>
  );
}
