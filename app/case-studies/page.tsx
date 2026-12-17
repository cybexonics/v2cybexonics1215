import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import SchemaMarkup from "@/components/SchemaMarkup"
import { categories, studies, lastChange } from "@/content/case-studies"
import Filters from "./filters"

const site = "https://www.cybexonics.com"
const url = site + "/case-studies"
const title = "App, Software and Website Case Studies | Cybexonics"
const description = "Follow a visit from Android check-in to a web dashboard and see how Worldbox Shipping handles freight estimates and rate changes."
const images = [{ url: site + "/images/study-collection.png", width: 1200, height: 630, alt: "Cybexonics case studies in app, software and website development" }]
export const metadata: Metadata = {
  title: { absolute: title }, description, alternates: { canonical: url }, robots: { index: true, follow: true },
  openGraph: { type: "website", url, locale: "en_IN", title, description, images },
  twitter: { card: "summary_large_image", title, description, images },
}

const schema = [
  { "@context": "https://schema.org", "@type": "CollectionPage", url, name: title, description,
    inLanguage: "en-IN", dateModified: lastChange, publisher: { "@id": site + "/#organization" },
    mainEntity: { "@type": "ItemList", numberOfItems: studies.length,
      itemListElement: studies.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.title, url: site + s.href })) } },
  { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: site + "/" },
    { "@type": "ListItem", position: 2, name: "Case studies", item: url },
  ] },
]

export default function CaseStudies() {
  return <>
    <Navigation />
    <SchemaMarkup schema={schema} />
    <main className="bg-white text-slate-950">
      <header className="border-b border-red-100 bg-gradient-to-br from-white via-red-50 to-white px-5 pb-12 pt-32 sm:pt-40">
        <div className="mx-auto max-w-6xl">
          <p className="border-l-4 border-red-600 pl-4 text-sm font-bold uppercase tracking-widest text-red-700">Cybexonics</p>
          <h1 className="my-5 text-5xl font-bold tracking-tight sm:text-6xl">Project case studies</h1>
          <p className="max-w-2xl text-lg leading-8 text-slate-700">How do you keep yesterday’s bills accurate when prices change today? Which details matter when quoting for freight? See the decisions behind the software we built.</p>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-5 py-12">
        <Filters categories={categories} items={studies.map(s => ({
          href: s.href, categories: s.categories,
          card: <article className="h-full overflow-hidden rounded-3xl border border-slate-200 shadow-sm">
            <Image width={1200} height={630} src={s.image} alt={s.alt} sizes="(min-width: 1152px) 540px, (min-width: 768px) 48vw, 95vw" className="w-full" />
            <div className="space-y-4 p-6 sm:p-8">
              <p className="text-sm font-semibold text-red-700">{s.categories.join(" · ")}</p>
              <h2 className="text-2xl font-bold tracking-tight"><Link data-study="project" className="hover:underline focus-visible:outline-offset-4" href={s.href}>{s.title} <ArrowUpRight aria-hidden className="inline text-red-700" /></Link></h2>
              <p className="leading-7 text-slate-700">{s.summary}</p>
              <p className="border-t pt-4 leading-7"><strong>Result</strong> · {s.outcome}</p>
            </div>
          </article>,
        }))} />
        <Link href="/contact" data-study="enquiry" className="mt-10 inline-flex rounded-full bg-red-700 px-6 py-4 font-semibold text-white hover:bg-red-800">Discuss your project</Link>
      </div>
    </main>
    <Footer />
  </>
}
