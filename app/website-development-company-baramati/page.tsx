import type { Metadata } from "next"
import LocalServicePage from "@/components/local/local-service-page"
import { websiteDevelopmentContent } from "@/content/local/baramati/website-development"

const canonicalUrl = `https://www.cybexonics.com/${websiteDevelopmentContent.slug}`

export function generateMetadata(): Metadata {
  return {
    title: {
      absolute: websiteDevelopmentContent.meta.title,
    },
    description: websiteDevelopmentContent.meta.description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: websiteDevelopmentContent.meta.title,
      description: websiteDevelopmentContent.meta.description,
      url: canonicalUrl,
      type: "website",
      images: [
        {
          url: "/og-image.jpg",
          width: 1200,
          height: 630,
          alt: websiteDevelopmentContent.meta.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: websiteDevelopmentContent.meta.title,
      description: websiteDevelopmentContent.meta.description,
      images: ["/og-image.jpg"],
    },
  }
}

export default function WebsiteDevelopmentBaramatiPage() {
  return <LocalServicePage content={websiteDevelopmentContent} />
}
