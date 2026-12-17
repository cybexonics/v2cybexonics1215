import { buildMetadata } from "@/lib/seo"

import PricingClient from "@/components/pages/pricing-client"

export const metadata = buildMetadata({
  path: "/pricing", title: "Website and Mobile App Pricing in India",
  description: "Website development starts at ₹9,999. Compare three website packages, Android and iOS app pricing and Cybexonics 360° solutions for your business.",
})

export default function PricingPage() {
  return <PricingClient />
}
