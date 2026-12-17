import StudyLinks from "@/components/study-links"
import { worldbox } from "@/content/case-studies"
import { spaProject } from "@/content/spa-project"
import { faqSchema } from "@/lib/faq-schema"
import { buildMetadata } from "@/lib/seo"
import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, MessageCircle } from "lucide-react"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import SchemaMarkup from "@/components/SchemaMarkup"
import { services, whatsapp } from "@/lib/uk-services"

const site = "https://www.cybexonics.com"
const hub = site + "/uk"
export const freight = worldbox

export function meta(slug: string, name: string, description: string): Metadata {
  return buildMetadata({
    path: slug ? "/uk/" + slug : "/uk", title: name, description,
    image: "/images/uk-" + (slug || "hub") + ".png", alt: name,
  })
}

type Rows = [string, string][]
export function Guide({ title, rows, label }: { title: string; rows: Rows; label?: string }) {
  return <section>
    {label && <strong>{label}</strong>}
    <h2>{title}</h2>
    <dl className="divide-y divide-slate-200">
      {rows.map(([key, value]) => <div key={key} className="grid gap-2 py-5 md:grid-cols-[28%_1fr]">
        <dt className="font-bold text-slate-900">{key}</dt><dd>{value}</dd>
      </div>)}
    </dl>
  </section>
}

export const button = "inline-flex items-center justify-center gap-3 rounded-full bg-red-700 hover:bg-red-800 px-6 py-4 text-center font-semibold leading-snug text-white"
export function UK({ slug, heading, intro, action, children, questions }: {
  slug: string; heading: string; intro: string; action: string; children: React.ReactNode; questions?: Rows
}) {
  const service = services.find(s => s.slug === slug)
  const crumbs = [["Home", site + "/"], ["UK", hub]]
  if (service) crumbs.push([service.label, hub + "/" + slug])
  const schema = [
    { "@type": "BreadcrumbList", itemListElement: crumbs.map(([name, item], index) => ({
      "@type": "ListItem", position: index + 1, name, item,
    })) },
    ...(service ? [service] : services).map(s => ({
      "@type": "Service", name: s.option, serviceType: s.option, url: hub + "/" + s.slug,
      provider: { "@id": site + "/#organization" }, areaServed: { "@type": "Country", name: "United Kingdom" },
    })),
  ].map(item => ({ "@context": "https://schema.org", ...item }))
  const href = service ? "/uk?service=" + slug + "#quote" : "#quote"
  return <>
    <Navigation />
    <SchemaMarkup schema={questions ? [...schema, faqSchema(questions)] : schema} />
    <main id="main" tabIndex={-1} className="bg-white text-slate-700 [&_:focus-visible]:outline [&_:focus-visible]:outline-offset-4 [&_:focus-visible]:outline-blue-500">
      <header className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 px-5 pb-16 pt-32 text-white">
        <div className="mx-auto max-w-5xl">
          <nav aria-label="Breadcrumb" className="mb-9 flex flex-wrap gap-3 text-sm">
            {crumbs.map(([name, url], i) => i === crumbs.length - 1 ?
              <span key={name} aria-current="page" className="text-red-300">{name}</span> :
              <span key={name}><Link className="underline underline-offset-4" href={url.slice(site.length)}>{name}</Link> <span aria-hidden="true"> / </span></span>)}
          </nav>
          <h1 className="max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">{heading}</h1>
          <p className="mb-8 mt-6 max-w-2xl text-lg leading-relaxed text-slate-200">{intro}</p>
          <Link className={button} href={href}>{action}<ArrowRight className="shrink-0" size={19}/></Link>
        </div>
      </header>
      <div className="mx-auto max-w-5xl space-y-14 px-5 py-14 text-lg leading-relaxed [&_h2]:mb-5 [&_h2]:text-3xl [&_h2]:font-bold [&_h2]:text-slate-900 [&_strong]:text-sm [&_strong]:uppercase [&_strong]:tracking-wider [&_strong]:text-red-700 [&_section_a]:font-semibold [&_section_a]:text-red-700 [&_section_a]:underline [&_section_a]:underline-offset-4">
        {children}
        {slug === "app-development" && <StudyLinks uk category="App Development" exclude={[spaProject.href]} />}
        {slug === "bespoke-software-development" && <StudyLinks uk category="Custom Software" exclude={[worldbox]} />}
        {slug === "web-development" && <StudyLinks uk category="Website Development" exclude={[worldbox]} />}
        {questions && <Guide title="Before you request a quotation" rows={questions} />}
        {service && <aside className="rounded-3xl bg-slate-100 p-6 sm:p-10">
          <h2>What would you like to try first?</h2>
          <p>Send our team in India a short outline. Suggest a time for a remote call in UK local time.</p>
          <div className="mt-6 flex flex-wrap items-center gap-6">
            <Link className={button} href={href}>{action}</Link>
            <a className="flex items-center gap-2 font-semibold" href={whatsapp(service.label)} target="_blank" rel="noopener noreferrer"><MessageCircle size={20}/>WhatsApp</a>
          </div>
        </aside>}
      </div>
    </main>
    <Footer />
  </>
}
