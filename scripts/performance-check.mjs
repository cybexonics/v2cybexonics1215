import { execFileSync } from "node:child_process"
import { readFileSync, mkdirSync } from "node:fs"
import { join } from "node:path"

// Use Lighthouse's default mobile device and simulated slow 4G throttling.
const directory = process.argv[2] || ".next/lighthouse"
mkdirSync(directory, { recursive: true })
const median = values => values.sort((a, b) => a - b)[1]

function assertBudget(path, metric, actual, target, tolerance = 0) {
  const miss = metric === "LCP (ms)" ? actual - target : target - actual
  console.log(path, metric, actual, "target", target)
  if (miss <= 0) return
  const severity = miss <= tolerance ? "warning" : "error"
  console.log("::" + severity + "::" + path + " " + metric + " " + actual + " missed " + target)
  if (severity === "error") process.exitCode = 1
}

for (const path of ["/", "/uk", "/india"]) {
  const results = []
  for (let i = 0; i < 3; i++) {
    const file = join(directory, (path.slice(1) || "home") + i + ".json")
    if (!process.argv[2]) {
      execFileSync("lighthouse", [
        "http://127.0.0.1:3000" + path, "--quiet", "--chrome-flags=--headless=new",
        "--output=json", "--output-path=" + file,
      ], { stdio: "inherit" })
    }
    const report = JSON.parse(readFileSync(file, "utf8"))
    if (report.runtimeError) throw Error(report.runtimeError.message)
    const scores = [report.audits["largest-contentful-paint"].numericValue,
      report.categories.performance.score, report.categories.accessibility.score]
    if (!scores.every(Number.isFinite)) throw Error("Missing Lighthouse metrics for " + path)
    results.push(scores)
  }
  assertBudget(path, "LCP (ms)", median(results.map(row => row[0])), 2500)
  assertBudget(path, "Performance", median(results.map(row => Math.round(row[1] * 100))), 90, 3)
  assertBudget(path, "Accessibility", median(results.map(row => Math.round(row[2] * 100))), 95, 3)
}
