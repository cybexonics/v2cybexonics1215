import { isPublishedStudy } from "@/content/case-studies"
import { faqSchema } from "@/lib/faq-schema"
import { buildMetadata } from "@/lib/seo"
import StudyLinks from "@/components/study-links"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, ArrowUpRight, ChevronDown, MessageCircle } from "lucide-react"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import SchemaMarkup from "@/components/SchemaMarkup"
import { spaProject } from "@/content/spa-project"
import { WHATSAPP_NUMBER } from "@/content/pricing"
import Estimate from "./estimate"
import DeliveryPreview from "./preview"
import { android, ios, both, applications, comparison, faqs, industries, platforms, problems, processSteps } from "./guide"
import styles from "./page.module.css"

const site = "https://www.cybexonics.com"
const url = site + "/app-development"
const title = "Mobile App Development Company in India | Cybexonics"
const description = "Build custom Android, iOS and cross-platform applications with CYBEXONICS. Explore real projects, development costs and request a free app estimate."
const images = [{ url: site + "/images/app-development.png", width: 1200, height: 630, alt: "Mobile app development by Cybexonics. A delivery app and dispatch dashboard with sample data." }]
const headline = "Custom Mobile App Development for Businesses and Startups"

export const metadata = buildMetadata({
  path: "/app-development", title, description,
  image: images[0].url, alt: images[0].alt,
})

const schema = [
  {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site + "/" },
      { "@type": "ListItem", position: 2, name: "Services", item: site + "/services" },
      { "@type": "ListItem", position: 3, name: "Mobile App Development", item: url },
    ],
  },
  {
    "@context": "https://schema.org", "@type": "Service", name: headline,
    serviceType: "Custom mobile app development", provider: { "@id": site + "/#organization" },
    url, description, image: images[0].url,
  },
]

function Quote({ placement, children }: { placement: "hero" | "comparison" | "pricing"; children: string }) {
  return (
    <a href="#estimate" data-app-placement={placement} className={styles.primary}>
      {children}<ArrowRight size={18} aria-hidden />
    </a>
  )
}

function Entries({ items }: { items: string[][] }) {
  return (
    <dl className="mt-8 grid gap-x-12 md:grid-cols-2">
      {items.map(([term, text]) => (
        <div key={term} className="border-t border-gray-200 py-5 dark:border-neutral-700">
          <dt className="text-lg font-semibold">{term}</dt>
          <dd className="mt-1 leading-7 text-gray-600 dark:text-gray-300">{text}</dd>
        </div>
      ))}
    </dl>
  )
}

export default function AppDevelopmentPage() {
  return (
    <div className="bg-white text-gray-950 dark:bg-neutral-950 dark:text-white">
      <Navigation />
      <SchemaMarkup schema={[...schema, faqSchema(faqs)]} />
      <main id="main" tabIndex={-1} className={styles.page}>
        <header className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-28 sm:px-8 lg:grid-cols-[1.08fr_1fr] lg:pb-24 lg:pt-36">
          <div>
            <p className={styles.label}>Mobile app development company in India</p>
            <h1 className="text-[clamp(2.125rem,4.3vw,3.75rem)] font-bold leading-[1.06] tracking-[-0.045em]">
              Custom Mobile App Development <span className="text-red-600 dark:text-red-400">for Businesses and Startups</span>
            </h1>
            <p className={styles.intro}>CYBEXONICS builds custom Android, iOS and cross-platform applications for businesses in India and worldwide. From customer-facing applications to internal management systems, we turn business requirements into working digital products.</p>
            <div className={styles.actions}>
              <Quote placement="hero">Get a Free Project Estimate</Quote>
              <Link className={styles.secondary} href="/portfolio">Explore Our Work</Link>
            </div>
          </div>
          <DeliveryPreview />
        </header>
        <section className={styles.band}>
          <div className={styles.wrap}>
            <p className={styles.label}>Business problems we solve</p>
            <h2>Where does your team lose time?</h2>
            <Entries items={problems} />
          </div>
        </section>
        <section className={styles.wrap}>
          <p className={styles.label}>Application development services</p>
          <h2>What kind of app do you need?</h2>
          <p className={styles.intro}>Start with the task your customer or employee needs to finish. These examples show what we can build around that task.</p>
          <Entries items={applications} />
        </section>
        {isPublishedStudy(spaProject.href) && <section className="bg-[#102d29] text-white">
          <div className={styles.wrap + " grid items-center gap-10 lg:grid-cols-2"}>
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-[#eed19b]">Featured project</p>
              <h2>{spaProject.title}</h2>
              <p className="mt-5 leading-7">Reception uses the native Android app to find a returning guest by mobile number, check their visit history and assign a specialist and room.</p>
              <p className="mt-4 leading-7">Billing records include discounts and the amount paid. Real-time synchronisation updates the web administration dashboard, where managers can review revenue and export PDF reports.</p>
              <Link className="mt-6 inline-flex items-center gap-2 font-semibold underline underline-offset-4" data-app-placement="project" href={spaProject.href}>
                Read the spa case study <ArrowRight size={18} aria-hidden />
              </Link>
            </div>
            <div>
              <Image src={spaProject.image} width={1200} height={630} alt="Illustrative Android guest check-in beside a web revenue report for the same visit" className="rounded-2xl border border-white/20" />
              <p className="my-5 leading-7">Personalise the Spa OS web demo with your spa’s name and create up to five sample bills. Use fictional customer information only.</p>
              <a className={styles.primary} data-app-placement="project" href={spaProject.demo} target="_blank" rel="noopener noreferrer">Try the free spa demo <ArrowUpRight size={18} aria-hidden /></a>
            </div>
          </div>
        </section>}
        <section className={styles.wrap}>
          <p className={styles.label}>Platform comparison</p>
          <h2>Android, iOS or both?</h2>
          <p className={styles.intro}>Check which phones your users already have and whether the app depends on specific hardware. Choose a comparison below.</p>
          <fieldset className={styles.compare}>
            <legend className="sr-only">Choose platforms to compare</legend>
            {["All platforms", ...platforms].map((label, i) => (
              <label key={label}><input type="radio" name="compare" defaultChecked={i === 0} value={i} />{label}</label>
            ))}
            <table>
              <caption className="sr-only">Mobile platform requirements and ongoing costs</caption>
              <thead><tr><th scope="col">Consideration</th>{platforms.map(p => <th key={p} scope="col">{p}</th>)}</tr></thead>
              <tbody>{comparison.map(([factor, ...values]) => (
                <tr key={factor}>
                  <th scope="row">{factor}</th>
                  {values.map((v, i) => <td key={v}><span className="block font-semibold md:hidden">{platforms[i]}</span>{v}</td>)}
                </tr>
              ))}</tbody>
            </table>
          </fieldset>
          <div className={styles.actions}><Quote placement="comparison">Help Me Choose the Right Platform</Quote></div>
        </section>
        <section className={styles.band}>
          <div className={styles.wrap}>
            <p className={styles.label}>Features and integrations</p>
            <h2>Connect the app to your business</h2>
            <Entries items={[
              ["Accounts and permissions", "Authentication protects customer accounts. Role-based access lets managers approve a refund while staff can only record a request."],
              ["Orders and payments", "Connect inventory management to a product catalogue and integrate a payment gateway for checkout."],
              ["Field updates", "Use maps and location services for assigned stops, then send a push notification when the delivery status changes."],
              ["Reporting and APIs", "Use APIs and real-time database synchronisation to feed admin dashboards, analytics and downloadable PDF reports."],
            ]} />
            <h3 className="mt-8 text-xl font-semibold">How we choose the technology</h3>
            <p className={styles.intro}>For the spa system, we used Kotlin and Jetpack Compose on Android, React for the web dashboard and Cloud Firestore in Firebase for shared records. For a two-platform release we can use React Native. Next.js is an option for the accompanying web portal.</p>
          </div>
        </section>
        <section className={styles.wrap}>
          <p className={styles.label}>Industries</p>
          <h2>How different teams could use an app</h2>
          <Entries items={industries} />
        </section>
        <section className={styles.band}>
          <div className={styles.split}>
            <div><p className={styles.label}>Our process</p><h2>From first conversation to launch</h2>
              <p className={styles.intro}>Here’s what you receive at each stage of a typical project.</p></div>
            <ol className="space-y-7 border-l border-gray-300 pl-8 dark:border-neutral-700">
              {processSteps.map(([step, detail], i) => (
                <li className="relative pl-2" key={step}>
                  <span className="absolute -left-[3.25rem] grid h-10 w-10 place-items-center rounded-full bg-red-700 text-sm font-semibold text-white">0{i + 1}</span>
                  <h3 className="text-lg font-semibold">{step}</h3>
                  <p className="mt-1 leading-7 text-gray-600 dark:text-gray-300">{detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section className={styles.split} id="pricing">
          <div>
            <p className={styles.label}>Pricing and timelines</p>
            <h2>What will your app cost?</h2>
            <p className={styles.intro}>The number of screens, user roles and platforms sets the starting scope. Backend requirements, payment integrations, third-party APIs and admin panels affect both cost and delivery time.</p>
            <p className={styles.intro}>A narrow first release can go to testing sooner. We estimate delivery after reviewing integrations and agree on maintenance requirements separately.</p>
          </div>
          <div className="rounded-3xl border border-gray-200 p-6 dark:border-neutral-700 sm:p-8">
            <h3 className="text-xl font-semibold">India · Starting prices</h3>
            <dl className="my-5 divide-y dark:divide-neutral-700">
              {[android, ios, both].map(option => (
                <div key={option.id} className="flex flex-wrap justify-between gap-2 py-4">
                  <dt>{option.title}</dt><dd className="font-semibold">{option.price}</dd>
                </div>
              ))}
            </dl>
            <p className="text-gray-600 dark:text-gray-300">Outside India? We quote your project individually.</p>
            <div className={styles.actions}><Quote placement="pricing">Request a Custom Quote</Quote></div>
          </div>
        </section>
        <section className={styles.band}>
          <div className={styles.split}>
            <div>
              <p className={styles.label}>Working remotely</p>
              <h2>Plan across time zones</h2>
              <p className={styles.intro}>Whether you’re in India, the UK, the USA, Canada, the UAE or elsewhere, we can start with a remote consultation. We document requirements, agree on milestones and schedule progress updates and development demonstrations around shared working hours.</p>
              <p className={styles.intro}>Your team can test a build before handover and agree on post-launch support.</p>
            </div>
            <div>
              <p className={styles.label}>Why CYBEXONICS</p>
              <h2>One team for the app and the office</h2>
              <p className={styles.intro}>Our IT consulting and custom business software work covers both sides of the workflow. You can discuss a field worker’s mobile screen and a manager’s web approval process with the same team.</p>
              <p className={styles.intro}>We agree on scope directly, including administration tools, integration responsibilities and ongoing technical support options.</p>
              <p className={styles.intro}>Planning a system for several teams or organisations? Explore <Link className="font-semibold underline underline-offset-4" href="/custom-software-development">custom software development</Link> beyond the mobile app.</p>
              <Link className={styles.link} href="/app-development-company-baramati">App development in Baramati</Link>
            </div>
          </div>
        </section>
        <section className={styles.wrap}>
          <p className={styles.label}>Frequently asked questions</p>
          <h2>Before you hire mobile app developers</h2>
          <div className="mt-8 divide-y dark:divide-neutral-700">
            {faqs.map(([q, a]) => (
              <details key={q} className="group">
                <summary className="flex cursor-pointer items-center justify-between gap-4 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                  {q}<ChevronDown aria-hidden className="shrink-0 group-open:rotate-180" />
                </summary>
                <p className="max-w-3xl pb-6 leading-7 text-gray-600 dark:text-gray-300">{a}</p>
              </details>
            ))}
          </div>
        </section>
        <section id="estimate" className={styles.band}>
          <div className={styles.split}>
            <div>
              <p className={styles.label}>Free project estimate</p>
              <h2>Let&apos;s Discuss Your App Idea</h2>
              <p className={styles.intro}>Tell us about the task you want to improve. A short description is enough to start. Please leave out passwords and private customer records.</p>
              <a className={styles.link} href={`https://wa.me/${WHATSAPP_NUMBER}`} data-app-placement="enquiry" target="_blank" rel="noopener noreferrer"><MessageCircle size={19} aria-hidden /> Discuss your app on WhatsApp</a>
            </div>
            <Estimate />
          </div>
        </section>
        <StudyLinks category="App Development" exclude={[spaProject.href]} />
      </main>
      <Footer />
    </div>
  )
}
