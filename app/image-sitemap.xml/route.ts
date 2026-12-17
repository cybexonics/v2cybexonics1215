import { studies } from "@/content/case-studies"
import { buildCanonical } from "@/lib/seo"

export const dynamic = "force-static"

function escapeUrl(path: string) {
  return buildCanonical(path).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
}

export function GET() {
  const pages: [string, string[]][] = [
    ["/case-studies", studies.map(s => s.image)],
    ["/app-development", studies.filter(s => s.categories.includes("App Development")).map(s => s.image)],
  ]
  const entries = pages.filter(([, images]) => images.length).map(([page, images]) => {
    const locations = images.map(src => "<image:image><image:loc>" + escapeUrl(src) + "</image:loc></image:image>")
    return "<url><loc>" + escapeUrl(page) + "</loc>" + locations.join("") + "</url>"
  })
  return new Response([
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...entries, "</urlset>",
  ].join("\n"), { headers: { "Content-Type": "application/xml; charset=utf-8" } })
}
