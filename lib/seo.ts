import type { Metadata } from "next"

export const isPreview = !!process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production"

const configuredSite = new URL(process.env.SITE_URL || "https://www.cybexonics.com")
if (!["cybexonics.com", "www.cybexonics.com"].includes(configuredSite.hostname)) {
  throw new Error("SITE_URL must use the Cybexonics domain")
}

export const SITE_URL = "https://" + configuredSite.hostname.replace(/^(www\.)?/, "www.")

export function buildCanonical(path: string) {
  const pathname = new URL(path, SITE_URL).pathname.replace(/\/{2,}/g, "/").replace(/\/+$/, "")
  return SITE_URL + (pathname || "/")
}

const regions = { "en-GB": buildCanonical("/uk"), "en-IN": buildCanonical("/india"), "x-default": buildCanonical("/") }

export function buildAlternates(path: string) {
  const canonical = buildCanonical(path)
  return { canonical, languages: Object.values(regions).includes(canonical) ? regions : undefined }
}

type PageInfo = {
  path: string
  title: string
  description: string
  image?: string
  alt?: string
  type?: "website" | "article"
  publishedTime?: string
  modifiedTime?: string
}

export function buildMetadata({ path, title, description, image = "/og-image.jpg", alt, type = "website", publishedTime, modifiedTime }: PageInfo): Metadata {
  const alternates = buildAlternates(path)
  const fullTitle = /cybexonics/i.test(title) ? title : title + " | Cybexonics"
  const images = [{ url: buildCanonical(image), width: 1200, height: 630, alt: alt || fullTitle }]
  return {
    title: { absolute: fullTitle }, description, alternates,
    openGraph: {
      ...(type === "article" ? { type, publishedTime, modifiedTime } : { type }),
      url: alternates.canonical, title: fullTitle, description, images, siteName: "Cybexonics",
      locale: /^\/uk(\/|$)/.test(path) ? "en_GB" : "en_IN",
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images },
  }
}
