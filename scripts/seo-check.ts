// Node 24 runs this TypeScript directly. Test the built app, without sending external requests.
import type { AddressInfo } from "node:net"
import type { IncomingMessage, ServerResponse } from "node:http"

interface HtmlNode {
  text: string
  rawText: string
  getAttribute(key: string): string | undefined
  querySelectorAll(selector: string): HtmlNode[]
  remove(): void
}

const { parse } = require("next/dist/compiled/node-html-parser") as { parse: (html: string) => HtmlNode }
const { createServer } = require("node:http") as typeof import("node:http")
const { readFileSync } = require("node:fs") as typeof import("node:fs")
const nextApp = require("next") as typeof import("next").default
const site = "https://www.cybexonics.com"
const cluster = new Map([["en-GB", "/uk"], ["en-IN", "/india"], ["x-default", "/"]])
const errors: string[] = []
const seen = new Map<string, string>()
const check = (ok: unknown, message: string) => { if (!ok) errors.push(message) }
const preview = !!process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production"

// Next 14 serialises the root URL as its origin. Both spellings have pathname "/".
const absolute = (url: string) => url === site ? site + "/" : url

function alternates(path: string, pairs: string[][], kind: string) {
  const expected = [...cluster.values()].includes(path) ? [...cluster] : []
  check(pairs.length === expected.length && expected.every(([lang, to]) =>
    pairs.some(([l, href]) => lang === l && absolute(href) === site + to)), path + " incorrect " + kind + " hreflang")
}

function audit(path: string, html: string) {
  const doc = parse(html)
  const all = (selector: string) => doc.querySelectorAll(selector)
  const values = (selector: string, key: string) => all(selector).map(n => n.getAttribute(key) || "")
  for (const [label, entries, limit] of [
    ["title", all("title").map(n => n.text), 60],
    ["description", values('meta[name="description"]', "content"), 160],
  ] as const) {
    const value = entries[0]?.trim() || ""
    check(entries.length === 1 && value && value.length <= limit, path + " invalid " + label + " (" + value.length + ")")
    const key = label + ":" + value.toLowerCase()
    check(!seen.has(key), path + " duplicate " + label + " with " + seen.get(key))
    seen.set(key, path)
  }
  for (const urls of [values('link[rel="canonical"]', "href"), values('meta[property="og:url"]', "content")]) {
    check(urls.length === 1 && absolute(urls[0]) === site + path, path + " canonical/og:url mismatch " + urls)
  }
  alternates(path, all("link").filter(n => n.getAttribute("hreflang")).map(n =>
    [n.getAttribute("hreflang") || "", n.getAttribute("href") || ""]), "HTML")
  const robots = values('meta[name="robots"],meta[name="googlebot"]', "content").join()
  check(/noindex|\bnone\b/i.test(robots) === preview, path + " invalid index policy")
  check(all("h1").length === 1, path + " must have one H1")
  check(all("img").every(n => n.getAttribute("alt") !== undefined), path + " missing alt")
  const schemas = all('script[type="application/ld+json"]')
  for (const script of schemas) {
    try {
      const data = JSON.parse(script.rawText)
      const items = Array.isArray(data) ? data : [data]
      check(items.length && items.every(item => item?.["@context"] && (item["@type"] || item["@graph"])), path + " malformed JSON-LD")
    } catch { errors.push(path + " invalid JSON-LD") }
  }
  const fields = [...values("meta", "content"), ...values("img", "alt"), ...values("input,textarea", "placeholder"), ...schemas.map(s => s.rawText)]
  all("script,style").forEach(n => n.remove())
  check(!/\byour-|\blorem\b|example\.com/i.test([doc.text, ...fields].join(" ")), path + " placeholder")
}

async function run() {
  const app = nextApp({ dev: false, dir: process.cwd() })
  await app.prepare()
  const handle = app.getRequestHandler()
  const server = createServer((req: IncomingMessage, res: ServerResponse) => handle(req, res))
  await new Promise<void>(resolve => server.listen(0, "127.0.0.1", resolve))
  const base = "http://127.0.0.1:" + (server.address() as AddressInfo).port
  async function read(path: string) {
    const res = await fetch(base + path, { redirect: "manual" })
    check(res.status === 200, path + " HTTP " + res.status)
    check(/noindex|\bnone\b/i.test(res.headers.get("x-robots-tag") || "") === preview, path + " invalid X-Robots-Tag")
    return res.text()
  }
  try {
    const xml = await read("/sitemap.xml")
    const robots = await read("/robots.txt")
    check(!/https?:\/\/cybexonics\.com|http:\/\/www\.cybexonics\.com/i.test(xml + robots), "noncanonical host in sitemap or robots")
    check(robots.includes("Sitemap: " + site + "/sitemap.xml"), "missing sitemap declaration")
    const images = await read("/image-sitemap.xml")
    check(robots.includes(site + "/image-sitemap.xml"), "missing image sitemap declaration")
    const imageUrls = [...images.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)]
    check(imageUrls.length, "empty image sitemap")
    for (const [, url] of imageUrls) {
      const res = await fetch(base + new URL(url).pathname, { redirect: "manual" })
      check(url.startsWith(site + "/") && res.status === 200 && res.headers.get("content-type")?.startsWith("image/"), "broken sitemap image " + url)
      await res.body?.cancel()
    }
    const routes = new Set<string>()
    for (const [block] of xml.matchAll(/<url>[\s\S]*?<\/url>/g)) {
      const loc = block.match(/<loc>(.*?)<\/loc>/)?.[1] || ""
      const path = new URL(loc, site).pathname
      check(loc === site + path && !routes.has(path) && (path === "/" || !path.endsWith("/")), "invalid or duplicate sitemap URL " + loc)
      routes.add(path)
      alternates(path, Array.from(block.matchAll(/hreflang="([^"]+)" href="([^"]+)"/g), m => [m[1], m[2]]), "sitemap")
    }
    const pages = Object.keys(JSON.parse(readFileSync(".next/server/app-paths-manifest.json", "utf8")))
    const generated = Object.keys(JSON.parse(readFileSync(".next/prerender-manifest.json", "utf8")).routes)
    const required = pages.filter(p => p.endsWith("/page") && !p.includes("[") && !p.startsWith("/_")).map(p => p.slice(0, -5) || "/")
    for (const path of [...required, ...generated.filter(p => p.startsWith("/blog/"))]) {
      check(routes.has(path), "missing sitemap URL " + path)
    }
    for (const path of routes) audit(path, await read(path))
    if (errors.length) throw Error(errors.join("\n"))
    console.log("SEO checks passed for " + routes.size + " routes")
  } finally {
    server.close()
    await app.close()
  }
}
run().catch(error => { console.error(error); process.exitCode = 1 })
