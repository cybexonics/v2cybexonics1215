import StudyLinks from "@/components/study-links"
import { buildMetadata } from "@/lib/seo"

import IndiaClient from "@/components/pages/india-client"

export const metadata = buildMetadata({
  path: "/india", title: "Web Development and IT Services in India",
  description: "Premium websites, mobile apps & SaaS platforms built for Indian businesses. Cybexonics — based in Baramati, Pune. Get your custom quote in 24 hours.",
})

export default function IndiaPage() {
  return <IndiaClient><StudyLinks /></IndiaClient>
}
