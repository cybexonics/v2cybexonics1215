import type { Metadata } from "next"
import PricingClient from "@/components/pages/pricing-client"

export const metadata: Metadata = {
  title: "Pricing & Plans — Websites, Mobile Apps & Cybexonics 360°",
  description:
    "Transparent INR pricing for Website Development starting at ₹9,999 (Essential, Professional, Advanced), Android & iOS Mobile Apps, and Cybexonics 360° digital business solutions.",
  alternates: {
    canonical: "/pricing",
  },
  openGraph: {
    title: "Pricing & Plans — Websites, Mobile Apps & Cybexonics 360°",
    description:
      "Transparent INR pricing for Website Development starting at ₹9,999 (Essential, Professional, Advanced), Android & iOS Mobile Apps, and Cybexonics 360° digital business solutions.",
    url: "/pricing",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Cybexonics Pricing and Plans",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pricing & Plans — Websites, Mobile Apps & Cybexonics 360°",
    description:
      "Transparent INR pricing for Website Development starting at ₹9,999 (Essential, Professional, Advanced), Android & iOS Mobile Apps, and Cybexonics 360° digital business solutions.",
    images: ["/og-image.jpg"],
  },
}

export default function PricingPage() {
  return <PricingClient />
}
