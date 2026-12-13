import type { Metadata } from "next"
import LocalServicePage from "@/components/local/local-service-page"
import { appDevelopmentContent } from "@/content/local/baramati/app-development"

const canonicalUrl = `https://www.cybexonics.com/${appDevelopmentContent.slug}`

export function generateMetadata(): Metadata {
  return {
    title: {
      absolute: appDevelopmentContent.meta.title,
    },
    description: appDevelopmentContent.meta.description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: appDevelopmentContent.meta.title,
      description: appDevelopmentContent.meta.description,
      url: canonicalUrl,
      type: "website",
      images: [
        {
          url: "/og-image.jpg",
          width: 1200,
          height: 630,
          alt: appDevelopmentContent.meta.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: appDevelopmentContent.meta.title,
      description: appDevelopmentContent.meta.description,
      images: ["/og-image.jpg"],
    },
  }
}

export default function AppDevelopmentBaramatiPage() {
  return <LocalServicePage content={appDevelopmentContent} />
}
