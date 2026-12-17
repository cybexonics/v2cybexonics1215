import { readFileSync, readdirSync } from "node:fs"

const site = "https://www.cybexonics.com"
const files = readdirSync("public").filter(file => /^[a-f0-9]{32}\.txt$/.test(file))
if (files.length !== 1) throw Error("Expected one public IndexNow verification file")
const key = readFileSync("public/" + files[0], "utf8").trim()
if (key + ".txt" !== files[0]) throw Error("IndexNow file mismatch")
const keyLocation = site + "/" + files[0]
const paths = [...new Set(process.argv.slice(2))]
if (!paths.length || paths.some(path => !/^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*)?$/.test(path))) {
  throw Error("Supply the changed canonical paths, e.g. npm run indexnow -- /uk /india")
}
const urlList = paths.map(path => site + path)
if (process.env.VERCEL_ENV !== "production" || process.env.INDEXNOW_PUBLISH !== "1") {
  console.log("Dry run. No URLs submitted.", urlList)
} else {
  const get = async url => {
    const res = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(15000) })
    if (!res.ok) throw Error("Publication check failed for " + url)
    return res.text()
  }
  const sitemap = await get(site + "/sitemap.xml")
  if ((await get(keyLocation)).trim() !== key) throw Error("Live verification file mismatch")
  for (const url of urlList) {
    if (!sitemap.includes("<loc>" + url + "</loc>")) throw Error("Unpublished URL " + url)
    await get(url)
  }
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ host: new URL(site).hostname, key, keyLocation, urlList }),
    signal: AbortSignal.timeout(15000),
  })
  if (!res.ok) throw Error("IndexNow HTTP " + res.status)
  console.log("IndexNow HTTP", res.status)
}
