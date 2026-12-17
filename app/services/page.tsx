import { buildMetadata } from "@/lib/seo"
import StudyLinks from "@/components/study-links"

import ServicesClient from "@/components/pages/services-client"

export const metadata = buildMetadata({
  path: "/services", title: "IT Services for Web, Apps, SEO and AI",
  description: "IT services for businesses in Pune, Maharashtra and the UK include web development, mobile apps, SaaS, UI/UX, SEO and AI. Explore our services.",
})

export default function ServicesPage() {
  return <ServicesClient><StudyLinks /></ServicesClient>
}