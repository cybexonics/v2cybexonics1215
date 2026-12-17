import { buildMetadata } from "@/lib/seo"
import type { Metadata } from "next"
import LocalServicePage from "@/components/local/local-service-page"
import { seoServicesContent } from "@/content/local/baramati/seo-services"

export function generateMetadata(): Metadata {
  return buildMetadata({ path: "/" + seoServicesContent.slug, title: seoServicesContent.meta.title, description: seoServicesContent.meta.description })
}

export default function SeoServicesBaramatiPage() {
  return <LocalServicePage content={seoServicesContent} />
}
