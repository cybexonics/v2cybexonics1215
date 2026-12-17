import StudyLinks from "@/components/study-links"
import type { Metadata } from "next"
import ServicesClient from "@/components/pages/services-client"

export const metadata: Metadata = {
  title: "IT Services for Web, Apps, SEO and AI",
  description:
    "IT services for businesses in Pune, Maharashtra and the UK include web development, mobile apps, SaaS, UI/UX, SEO and AI. Explore our services.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "IT Services for Web, Apps, SEO and AI",
    description:
      "IT services for businesses in Pune, Maharashtra and the UK include web development, mobile apps, SaaS, UI/UX, SEO and AI. Explore our services.",
    url: "/services",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Cybexonics",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "IT Services for Web, Apps, SEO and AI",
    description:
      "IT services for businesses in Pune, Maharashtra and the UK include web development, mobile apps, SaaS, UI/UX, SEO and AI. Explore our services.",
    images: ["/og-image.jpg"],
  },
}

export default function ServicesPage() {
  return <ServicesClient><StudyLinks /></ServicesClient>
}