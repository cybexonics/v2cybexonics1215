import type { Metadata } from "next"
import LocalServicePage from "@/components/local/local-service-page"
import { seoServicesContent } from "@/content/local/baramati/seo-services"

const canonicalUrl = `https://www.cybexonics.com/${seoServicesContent.slug}`

export function generateMetadata(): Metadata {
  return {
    title: {
      absolute: seoServicesContent.meta.title,
    },
    description: seoServicesContent.meta.description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: seoServicesContent.meta.title,
      description: seoServicesContent.meta.description,
      url: canonicalUrl,
      type: "website",
      images: [
        {
          url: "/og-image.jpg",
          width: 1200,
          height: 630,
          alt: seoServicesContent.meta.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: seoServicesContent.meta.title,
      description: seoServicesContent.meta.description,
      images: ["/og-image.jpg"],
    },
  }
}

export default function SeoServicesBaramatiPage() {
  return <LocalServicePage content={seoServicesContent} />
}
