import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { FeedbackButton } from "@/components/FeedbackButton";
const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
export const metadata: Metadata = { title: "War Image Brief", description: "OSINT satellite imagery index" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} antialiased`}>
      <body className="min-h-full flex flex-col">
        {children}
        <FeedbackButton siteName="War Image Brief" siteUrl="https://war-image-brief.vercel.app" />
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
      </body>
    </html>
  );
}
