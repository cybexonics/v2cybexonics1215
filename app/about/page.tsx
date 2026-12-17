import { buildMetadata } from "@/lib/seo"

import AboutClient from "@/components/pages/about-client"

export const metadata = buildMetadata({
  path: "/about", title: "About Us — IT Consultants in Baramati, Pune",
  description: "Meet the Cybexonics team — passionate IT consultants from Baramati delivering world-class web development, AI & SaaS solutions across India and the UK.",
})

export default function AboutPage() {
  return <AboutClient />
}
