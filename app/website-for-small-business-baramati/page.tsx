import type { Metadata } from "next"
import LocalServicePage from "@/components/local/local-service-page"
import { smallBusinessWebsiteContent } from "@/content/local/baramati/small-business-website"

const canonicalUrl = `https://www.cybexonics.com/${smallBusinessWebsiteContent.slug}`

export function generateMetadata(): Metadata {
  return {
    title: {
      absolute: smallBusinessWebsiteContent.meta.title,
    },
    description: smallBusinessWebsiteContent.meta.description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: smallBusinessWebsiteContent.meta.title,
      description: smallBusinessWebsiteContent.meta.description,
      url: canonicalUrl,
      type: "website",
      images: [
        {
          url: "/og-image.jpg",
          width: 1200,
          height: 630,
          alt: smallBusinessWebsiteContent.meta.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: smallBusinessWebsiteContent.meta.title,
      description: smallBusinessWebsiteContent.meta.description,
      images: ["/og-image.jpg"],
    },
  }
}

export default function SmallBusinessWebsiteBaramatiPage() {
  return <LocalServicePage content={smallBusinessWebsiteContent} />
}
