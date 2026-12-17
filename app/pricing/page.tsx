import type { Metadata } from "next"
import PricingClient from "@/components/pages/pricing-client"

export const metadata: Metadata = {
  title: "Website and Mobile App Pricing in India",
  description:
    "Website development starts at ₹9,999. Compare three website packages, Android and iOS app pricing and Cybexonics 360° solutions for your business.",
  alternates: {
    canonical: "/pricing",
  },
  openGraph: {
    title: "Website and Mobile App Pricing in India",
    description:
      "Website development starts at ₹9,999. Compare three website packages, Android and iOS app pricing and Cybexonics 360° solutions for your business.",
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
    title: "Website and Mobile App Pricing in India",
    description:
      "Website development starts at ₹9,999. Compare three website packages, Android and iOS app pricing and Cybexonics 360° solutions for your business.",
    images: ["/og-image.jpg"],
  },
}

export default function PricingPage() {
  return <PricingClient />
}
