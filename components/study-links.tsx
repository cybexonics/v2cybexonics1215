import Link from "next/link"
import { studies, type Category } from "@/content/case-studies"

const services: Record<Category, string> = {
  "App Development": "/app-development",
  "Custom Software": "/custom-software-development",
  "Website Development": "/website-development-company-baramati",
  "SEO, AEO and GEO": "/seo-services-baramati",
}

export default function StudyLinks({ current, category, uk = false, exclude = [] }: {
  current?: string; category?: Category; uk?: boolean; exclude?: string[]
}) {
  const subject = studies.find(s => s.href === current)
  const related = studies.filter(s => s.href !== current && !exclude.includes(s.href) &&
    (!category || s.categories.includes(category)) &&
    (!subject || s.categories.some(c => subject.categories.includes(c))))
  return <section className="bg-slate-50 px-5 py-10 text-slate-950">
    <div className="mx-auto max-w-5xl">
      <h2 className="mb-5 text-2xl font-bold">{subject ? "Related work and services" : uk && related.length ? "Projects in India" : "Explore our work"}</h2>
      <ul className="flex flex-wrap gap-x-7 gap-y-4 font-semibold text-red-700 underline underline-offset-4">
        {related.map(s => <li key={s.href}><Link data-study="project" href={s.href + (uk ? "?region=uk" : "")}>{s.title}</Link></li>)}
        {subject?.categories.map(c => <li key={c}><Link data-study="service" href={uk ? "/uk/seo-services" : services[c]}>{c}</Link></li>)}
        <li><Link data-study="collection" href="/case-studies">All case studies</Link></li>
      </ul>
    </div>
  </section>
}
