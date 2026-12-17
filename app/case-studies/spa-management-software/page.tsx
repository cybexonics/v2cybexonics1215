import { notFound } from "next/navigation"
import StudyLinks from "@/components/study-links"
import { studies } from "@/content/case-studies"
import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import SchemaMarkup from "@/components/SchemaMarkup"
import { spaProject as project } from "@/content/spa-project"
import { Screens, Walkthrough } from "./screens"

const title = "Spa Management Software Case Study | CYBEXONICS"
const description = "See how CYBEXONICS built connected Android and web apps for spa check-in, billing and revenue reporting. Try the personalised five-bill demo."
const headline = "Custom spa management software for Android and web"
const site = "https://www.cybexonics.com"
const url = site + project.href
const study = studies.find(s => s.href === project.href)
const images = [{ url: site + project.image, width: 1200, height: 630, alt: "Illustrative spa check-in and revenue screens with sample data" }]

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  robots: { index: true, follow: true },
  openGraph: { locale: "en_IN", modifiedTime: study?.modified, type: "article", url, title, description, images },
  twitter: { card: "summary_large_image", title, description, images },
}

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [["Home", site + "/"], ["Case studies", site + "/case-studies"], [project.title, url]].map(([name, item], i) => ({
      "@type": "ListItem", position: i + 1, name, item,
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline, description, url, dateModified: study?.modified, inLanguage: "en-IN", image: images[0].url,
    author: { "@id": site + "/#organization" },
    publisher: { "@id": site + "/#organization" },
  },
]

const heading = "text-3xl font-bold tracking-tight sm:text-4xl"
const copy = "mt-5 text-lg leading-8 text-gray-700"
const button = "inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 font-semibold motion-safe:transition-colors"
const primary = button + " bg-red-600 text-white shadow-md hover:bg-red-700"
const secondary = button + " border border-red-600 text-red-700 hover:bg-red-50"

function Demo({ placement }: { placement: "hero" | "demo" }) {
  return (
    <a href={project.demo} target="_blank" rel="noopener noreferrer" data-spa-placement={placement} className={primary}>
      Try the free spa demo <ArrowUpRight aria-hidden size={18} />
    </a>
  )
}

export default function SpaCaseStudy() {
  if (!study) notFound()
  return (
    <div className="bg-white text-gray-900">
      <Navigation />
      <main>
        <SchemaMarkup schema={schema} />
        <article>
          <header className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-32 lg:grid-cols-[5fr_6fr] lg:pt-40">
            <div>
              <p className="text-sm font-semibold leading-6 text-red-700">Confidential wellness spa projects · Mumbai and Baramati, India</p>
              <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl xl:text-6xl">{headline}</h1>
              <p className={copy}>A returning guest asks for the same treatment as last time. With a mobile number, reception can find the previous visit, check the treatment and record today’s booking. Managers can see the updated figures on the web dashboard without entering the booking again.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Demo placement="hero" />
                <Link href={project.contact} data-spa-placement="hero" className={secondary}>Build something similar</Link>
              </div>
            </div>
            <Screens />
          </header>

          <div className="bg-gray-50 px-5 py-16">
            <div className="mx-auto max-w-4xl">
              <h2 className={heading}>What the front desk needed to know</h2>
              <p className={copy}>Had this guest visited before? Which treatment did they choose? How did they pay? Staff needed a reliable way to answer all three questions while the guest was at reception.</p>
              <p className={copy}>Owners also wanted to see how individual visits added up to daily and monthly revenue.</p>
              <h2 className={heading + " mt-16"}>From check-in to a recorded payment</h2>
              <p className="mt-4 text-gray-600">Explore each step with sample data. Staff record how the guest paid. The app does not process payments.</p>
              <Walkthrough />
            </div>
          </div>

          <div className="mx-auto max-w-4xl space-y-16 px-5 py-16">
            <section>
              <h2 className={heading}>One visit, two screens</h2>
              <p className={copy}>At each spa, the native Android app and the desktop web app share a Cloud Firestore database. Real-time updates keep reception and management in sync. Each visit stores the price actually charged.</p>
              <aside className="mt-7 rounded-2xl border border-red-100 bg-red-50 p-6">
                <h3 className="font-semibold text-red-800">Illustrative example · A price change</h3>
                <p className="mt-3 leading-7">A 60-minute massage costs ₹2,000. A 10% discount brings the recorded payment to <strong>₹1,800</strong>. When the menu price changes to ₹2,200, the original visit still contributes <strong>₹1,800</strong> to revenue.</p>
              </aside>
            </section>
            <section>
              <h2 className={heading}>What managers can see</h2>
              <p className={copy}>Managers can search customer histories, maintain the treatment list, manage specialists and rooms, and review visits, discounts, average spend and revenue. PDF reports give them a record they can share with their accounts team.</p>
              <p className={copy}>A second spa asked for a monthly breakdown of cash and online receipts. We added that view to its separate system so the owner could reconcile each payment method at month-end.</p>
            </section>
            <section>
              <h2 className={heading}>How we built it</h2>
              <p className={copy}>Our <Link className="text-red-700 underline" href="/app-development" data-study="service">Android app development</Link> team used Kotlin and Jetpack Compose for check-in. We built the browser dashboard in React. Cloud Firestore synchronises visits across both screens, and jsPDF generates reports on the web.</p>
              <Link href="/custom-software-development" data-study="service" className="mt-4 inline-block font-semibold text-red-700 underline">Explore our custom software services</Link>
            </section>
            <section>
              <h2 className={heading}>Try it with your spa’s name</h2>
              <p className={copy}>Enter your business details and create up to five sample bills in the personalised Cybexonics Spa OS demo. Use fictional guest details only. To continue beyond five bills or discuss changes for your team, contact CYBEXONICS.</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Demo placement="demo" />
                <a className={secondary} data-spa-placement="demo" href={project.whatsapp} target="_blank" rel="noopener noreferrer">Discuss the full version</a>
              </div>
            </section>
          </div>

          <section className="bg-gradient-to-br from-red-700 to-red-800 px-5 py-20 text-center text-white">
            <h2 className={heading}>What does your team enter twice?</h2>
            <p className="mx-auto my-7 max-w-2xl text-lg leading-8">If your staff copy bookings, payments or customer details between devices, tell us where the extra work happens. We’ll help you map out a custom app or web system around that workflow.</p>
            <Link href={project.contact} data-spa-placement="closing" className={button + " bg-white text-red-700 hover:bg-red-50"}>Build something similar</Link>
          </section>
        </article>
        <StudyLinks current={project.href} />
      </main>
      <Footer />
    </div>
  )
}
