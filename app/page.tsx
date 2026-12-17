import FeaturedCaseStudies from "@/components/featured-case-studies"
import { buildMetadata } from "@/lib/seo"
import { currentClocks } from "@/lib/clocks"

import HomeClient from "@/components/pages/home-client"

const title = "Cybexonics | Web, App Development & IT Consulting"
const description =
  "Cybexonics IT Consultants provides website development, mobile app development, custom software, SEO and AI automation services for businesses worldwide."

export const metadata = buildMetadata({
  path: "/", title, description,
})

export const dynamic = "force-dynamic"

export default function HomePage() {
  return <HomeClient initialClocks={currentClocks()} featured={<FeaturedCaseStudies />} />
}
