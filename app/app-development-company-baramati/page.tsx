import { buildMetadata } from "@/lib/seo"
import type { Metadata } from "next"
import LocalServicePage from "@/components/local/local-service-page"
import { appDevelopmentContent } from "@/content/local/baramati/app-development"

export function generateMetadata(): Metadata {
  return buildMetadata({ path: "/" + appDevelopmentContent.slug, title: appDevelopmentContent.meta.title, description: appDevelopmentContent.meta.description })
}

export default function AppDevelopmentBaramatiPage() {
  return <LocalServicePage content={appDevelopmentContent} />
}
