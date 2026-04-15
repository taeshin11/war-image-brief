import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Script from 'next/script'
import "./globals.css";
import { FeedbackButton } from "@/components/FeedbackButton";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: 'War Image Brief | OSINT Conflict Intelligence',
    template: '%s | War Image Brief'
  },
  description: 'OSINT-verified image intelligence briefs from active conflict zones for researchers and journalists',
  keywords: 'war imagery, OSINT, satellite imagery, conflict images, war intelligence',
  openGraph: {
    type: 'website',
    siteName: 'War Image Brief',
    title: 'War Image Brief | OSINT Conflict Intelligence',
    description: 'OSINT-verified image intelligence briefs from active conflict zones for researchers and journalists',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'War Image Brief',
    description: 'OSINT-verified image intelligence briefs from active conflict zones for researchers and journalists',
  },
  verification: {
    google: 'WddgcbVJsL2BGHNAje5m6DK56IcR0Mw5UOqozI2Xtrc',
  },
  other: {
    'google-adsense-account': 'ca-pub-7098271335538021',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "War Image Brief",
              "url": "https://war-image-brief.vercel.app",
              "description": "OSINT-verified image intelligence briefs from active conflict zones for researchers and journalists",
              "publisher": { "@type": "Organization", "name": "War Image Brief", "url": "https://war-image-brief.vercel.app" }
            })
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
        <FeedbackButton siteName="War Image Brief" siteUrl="https://war-image-brief.vercel.app" />
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7098271335538021"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
