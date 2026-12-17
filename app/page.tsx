import { currentClocks } from "@/lib/clocks"
import type { Metadata } from "next"
import HomeClient from "@/components/pages/home-client"

const title = "Cybexonics | Web, App Development & IT Consulting"
const description =
  "Cybexonics IT Consultants provides website development, mobile app development, custom software, SEO and AI automation services for businesses worldwide."

export const metadata: Metadata = {
  title: {
    absolute: title,
  },
  description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title,
    description,
    url: "/",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Cybexonics",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.jpg"],
  },
}

export const dynamic = "force-dynamic"

export default function HomePage() {
  return <HomeClient initialClocks={currentClocks()} />
}
