import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import type { Study } from "@/content/case-studies"

export default function StudyCard({ study: s, featured = false }: {
  study: Extract<Study, { status: "published" }>
  featured?: boolean
}) {
  const Heading = featured ? "h3" : "h2"
  return (
    <article className="h-full overflow-hidden rounded-3xl border border-slate-200 shadow-sm">
      <Image width={1200} height={630} src={s.image} alt={s.alt} sizes="(min-width: 1152px) 540px, (min-width: 768px) 48vw, 95vw" className="w-full" />
      <div className="space-y-4 p-6 sm:p-8">
        <p className="text-sm font-semibold text-red-700">{s.categories.join(" · ")}</p>
        <Heading className="text-2xl font-bold tracking-tight"><Link data-study="project" className="hover:underline focus-visible:outline-offset-4" href={s.href}>{s.title} <ArrowUpRight aria-hidden className="inline text-red-700" /></Link></Heading>
        <p className="leading-7 text-slate-700">{s.summary}</p>
        <p className="border-t pt-4 leading-7"><strong>Result</strong> · {s.outcome}</p>
      </div>
    </article>
  )
}
