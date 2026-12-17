import { buildMetadata } from "@/lib/seo"
import StudyLinks from "@/components/study-links"

import PortfolioClient from "@/components/pages/portfolio-client"

export const metadata = buildMetadata({
  path: "/portfolio", title: "Web Development and App Project Portfolio",
  description: "Explore Cybexonics projects — responsive websites, SaaS platforms & mobile apps built for real businesses across India and the UK. See our results.",
})

export default function PortfolioPage() {
  return <PortfolioClient><StudyLinks /></PortfolioClient>
}
