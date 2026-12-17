import StudyLinks from "@/components/study-links"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Suspense } from "react"
import UKClient from "@/components/pages/uk-client"
import { services } from "@/lib/uk-services"
import { UK, meta } from "./shared"

const slug = ""
export const metadata = meta(slug, "UK App, Software, Web and SEO Services",
  "Discuss a mobile app, bespoke system, website or search problem with our team in India. Choose a starting point and request a personalised quotation.")

export default function Page() {
  return (
    <UK slug={slug}
      heading="What would you like to build?"
      intro="You may have a sketch for a new app, a system your team has outgrown or a website that rarely brings in an enquiry. Tell us what you want people to be able to do. Our team in India works with you remotely to decide what to tackle first."
      action="Request a project quotation"
    >
      <div className="grid gap-5 md:grid-cols-2">
        {services.map(({ slug, label, hint }, index) => <Link key={slug} href={"/uk/" + slug} className="group rounded-2xl border border-slate-200 p-6 shadow-sm hover:border-red-500">
          <div className="mb-5 flex justify-between text-red-700"><strong>0{index + 1}</strong><ArrowRight /></div>
          <h2>{label}</h2>{hint}
        </Link>)}
      </div>
      <section>
        <h2>Working remotely with our team in India</h2>
        <p>Share a short outline and suggest a convenient call time in UK local time. Bring a sketch or a blank copy of the form your team uses today. Leave out customer records and passwords.</p>
        <p className="my-5">Ask for a quotation that sets out scope, currency, exclusions, third-party costs and handover terms. If you handle personal information, discuss hosting, access and retention before we price the work. Agree review points, account access and what you’ll receive before work starts.</p>
        <Link href="/portfolio">See our work</Link>
      </section>
      <StudyLinks uk />
      <div id="quote-form" className="scroll-mt-28">
        <Suspense fallback={<p>Loading the quotation form…</p>}><UKClient /></Suspense>
      </div>
    </UK>
  )
}
