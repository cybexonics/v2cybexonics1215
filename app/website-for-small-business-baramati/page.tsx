import { buildMetadata } from "@/lib/seo"
import type { Metadata } from "next"
import LocalServicePage from "@/components/local/local-service-page"
import { smallBusinessWebsiteContent } from "@/content/local/baramati/small-business-website"

export function generateMetadata(): Metadata {
  return buildMetadata({ path: "/" + smallBusinessWebsiteContent.slug, title: smallBusinessWebsiteContent.meta.title, description: smallBusinessWebsiteContent.meta.description })
}

export default function SmallBusinessWebsiteBaramatiPage() {
  return <LocalServicePage content={smallBusinessWebsiteContent} />
}
