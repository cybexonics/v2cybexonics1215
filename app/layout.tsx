import { SITE_URL as SITE, isPreview } from "@/lib/seo"
import Analytics from "@/components/analytics"
import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import SchemaMarkup from "@/components/SchemaMarkup"

const inter = Inter({ subsets: ["latin"], display: "swap" })



const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  legalName: "Cybexonics IT Consultants Pvt. Ltd.",
  founder: { "@id": SITE + "/#founder" },
  "@id": `${SITE}/#organization`,
  name: "Cybexonics IT Consultants Pvt. Ltd.",
  alternateName: "Cybexonics",
  url: SITE,
  logo: `${SITE}/images/logo_1080.png`,
  email: "aayush@cybexonics.com",
  telephone: "+919604902393",
  foundingDate: "2024-09-02",
  areaServed: ["IN", "GB"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Office No. 4, 1st Floor, The Vidya Tower, Pencil Chowk",
    addressLocality: "Baramati",
    addressRegion: "Maharashtra",
    postalCode: "413102",
    addressCountry: "IN",
  },
  // Only list profiles that really exist. Add the LinkedIn company page,
  // Clutch and GoodFirms here once they are live.
  sameAs: ["https://www.instagram.com/cybexonics.it_consultants"],
}

const founderSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": SITE + "/#founder",
  name: "Aayush Panchal",
  jobTitle: "Founder",
  worksFor: { "@id": SITE + "/#organization" },
}

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE}/#website`,
  name: "Cybexonics",
  url: SITE,
  publisher: { "@id": `${SITE}/#organization` },
}

const google = process.env.NEXT_PUBLIC_GSC_VERIFICATION?.trim()
const bing = process.env.NEXT_PUBLIC_BING_VERIFICATION?.trim()

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "Cybexonics — IT Consultants Baramati, Pune",
    template: "%s | Cybexonics", // page titles must NOT add "| Cybexonics" themselves
  },
  description:
    "Custom websites, mobile apps & SaaS platforms for Indian & UK businesses. Trusted IT consultants in Baramati, Pune.",
  authors: [{ name: "Cybexonics IT Consultants" }],
  creator: "Cybexonics IT Consultants",
  verification: {
    google: google || undefined,
    other: bing ? { "msvalidate.01": bing } : undefined,
  },
  robots: {
    index: !isPreview,
    follow: !isPreview,
    googleBot: {
      index: !isPreview,
      follow: !isPreview,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/cybexonics-favicon.png",
    apple: "/cybexonics-favicon.png",
  },
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Cybexonics",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Cybexonics — IT Consultants Baramati Pune" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@cybexonics",
    creator: "@cybexonics",
    images: ["/og-image.jpg"],
  },
  // NO global canonical here. Every page sets its own.
}

export const viewport = {
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[200] focus:rounded-lg focus:bg-white focus:p-4 focus:text-slate-950">Skip to content</a>
        <Analytics />
        <SchemaMarkup schema={[organizationSchema, founderSchema, websiteSchema]} />
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}