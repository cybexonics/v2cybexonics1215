import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { studies } from "@/content/case-studies"
import StudyCard from "./study-card"

export default function FeaturedCaseStudies() {
  const featured = studies.slice(0, 3)
  if (!featured.length) return null

  return (
    <section aria-labelledby="featured-studies" className="bg-white px-4 pt-16">
      <div className="mx-auto max-w-6xl">
        <h2 id="featured-studies" className="mb-9 text-center text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
          Featured Case Studies
        </h2>
        <ul className={`grid gap-7 text-slate-950 ${featured.length === 1 ? "mx-auto max-w-xl" : "md:grid-cols-2"} ${featured.length === 3 ? "lg:grid-cols-3" : ""}`}>
          {featured.map(study => <li key={study.href}><StudyCard study={study} featured /></li>)}
        </ul>
        <div className="mt-9 text-center">
          <Link href="/case-studies" data-study="collection"
            className="inline-flex items-center gap-3 rounded-full bg-red-700 px-6 py-4 font-semibold text-white transition-colors hover:bg-red-800 focus-visible:outline-offset-4 focus-visible:outline-red-700">
            View All Case Studies <ArrowRight size={18} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  )
}
