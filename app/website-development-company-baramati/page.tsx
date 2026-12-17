import { buildMetadata } from "@/lib/seo"
import type { Metadata } from "next"
import LocalServicePage from "@/components/local/local-service-page"
import { websiteDevelopmentContent } from "@/content/local/baramati/website-development"

export function generateMetadata(): Metadata {
  return buildMetadata({ path: "/" + websiteDevelopmentContent.slug, title: websiteDevelopmentContent.meta.title, description: websiteDevelopmentContent.meta.description })
}

export default function WebsiteDevelopmentBaramatiPage() {
  return <LocalServicePage content={websiteDevelopmentContent} />
}
