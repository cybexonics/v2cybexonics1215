import { SITE_URL, isPreview } from "@/lib/seo"

export default function robots() {
  return {
    rules: isPreview ? { userAgent: "*", disallow: "/" } : {
      userAgent: "*", allow: "/", disallow: ["/api/", "/admin/"],
    },
    sitemap: [SITE_URL + "/sitemap.xml", SITE_URL + "/image-sitemap.xml"],
  }
}
