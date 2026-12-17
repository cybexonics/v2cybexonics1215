import { isPublishedStudy, worldbox } from "@/content/case-studies"
import { faqSchema } from "@/lib/faq-schema"
import { buildMetadata } from "@/lib/seo"
import StudyLinks from "@/components/study-links"

import Link from "next/link"
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronDown, MessagesSquare, Ship, Smartphone } from "lucide-react"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import SchemaMarkup from "@/components/SchemaMarkup"
import { WHATSAPP_NUMBER } from "@/content/pricing"
import { spaProject } from "@/content/spa-project"
import IdeaForm from "./idea-form"
import ProduceRequest from "./produce-request"
import styles from "./page.module.css"

const site = "https://www.cybexonics.com"
const url = site + "/custom-software-development"
const title = "Custom Software Development Services | CYBEXONICS"
const description = "Explore how CYBEXONICS turns ideas into custom software, from startup prototypes to platforms for multiple teams. See real projects and discuss yours."
const images = [{ url: site + "/images/custom-software.png", width: 1200, height: 630, alt: "Illustrative concept for matching a buyer’s 500 kg request with two growers’ offers" }]

export const metadata = buildMetadata({
  path: "/custom-software-development", title, description,
  image: images[0].url, alt: images[0].alt,
})

const schema = [
  {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site + "/" },
      { "@type": "ListItem", position: 2, name: "Services", item: site + "/services" },
      { "@type": "ListItem", position: 3, name: "Custom software development", item: url },
    ],
  },
  {
    "@context": "https://schema.org", "@type": "Service",
    name: "Custom software development", serviceType: "Custom software development",
    provider: { "@id": site + "/#organization" }, url, description, image: images[0].url,
  },
]

const concepts = [
  ["A platform for doctors and medical representatives",
    "Could a doctor set availability, a medical representative request a meeting and a coordinator see which requests still need a reply? A first version could connect all three views through one appointment record.",
    "Who can request, approve or reschedule a meeting?"],
  ["A marketplace for farmers and exporters",
    "What happens when one grower can supply only part of an export order? A buyer could specify quantity, grade and delivery date. An exporter could combine offers from several growers and see what remains unfilled.",
    "Could you test matching supply to demand before adding logistics or payments?"],
  ["A CRM built around your sales process",
    "One salesperson might qualify an enquiry, another prepare a proposal and a manager approve exceptions. A distributor’s CRM could show who owns the next action and what changed at each handover.",
    "Which exceptions need a manager’s approval on your team today?"],
]

const scope = [
  ["Prototype", "Will people understand the idea?", "Test one uncertain interaction, such as combining two offers, with a clickable example."],
  ["Minimum viable product (MVP)", "Can real users finish one task?", "Let a small group complete a request from start to finish and learn where they need help."],
  ["Multi-role platform", "Who can see or change each record?", "Give each organisation its own workspace and define what buyers, suppliers and coordinators can share."],
  ["Integration", "Does part of the system already work?", "Keep an existing tool and connect it to another, for example by passing approved orders to your inventory system."],
]

const stages = [
  ["Describe the task", "Bring a sketch or walk us through today’s process. Together we can map the people involved and who makes each decision."],
  ["Test the uncertain part", "Choose a step that might be confusing. A prototype lets you watch someone try it before deciding how the full system should work."],
  ["Agree on a first release", "Identify what users must be able to finish on day one. Review the proposed scope, quotation and milestones, including what can wait."],
  ["Build and review", "At each milestone, try a working flow with sample data. Tell us where a permission, handover or screen needs to change."],
  ["Plan launch and support", "Decide who tests the release, transfers existing records and helps users get started. Agree on handover, hosting and ongoing support before launch."],
]

const questions = [
  ["Can I approach you with only an idea?", "Yes. A short description of the intended user, the task and the result they want is enough to start. You don’t need a technical specification."],
  ["Does each user need a separate app?", "One product can show different views according to each person’s role. Separate interfaces can help when someone in the field needs a phone and an office team needs a larger screen for reports."],
  ["Can you connect software I already use?", "We first check the access your provider allows, the permissions available, the APIs and the data formats. That tells us what can be exchanged and whether a file import would be simpler."],
  ["How do you estimate cost and delivery time?", "We review the user roles, integrations, existing data to migrate and testing needed for the first release. Those decisions shape your personalised quotation."],
  ["Who owns the code, and what happens after launch?", "Code ownership, handover, hosting and maintenance must be agreed in writing. Include repository access, third-party licences and responsibility for future updates in that discussion."],
]

export default function CustomSoftwarePage() {
  return (
    <div className="bg-white text-gray-950 dark:bg-neutral-950 dark:text-white">
      <Navigation />
      <SchemaMarkup schema={[...schema, faqSchema(questions)]} />
      <main id="main" tabIndex={-1} className={styles.page}>
        <header className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-28 sm:px-8 lg:grid-cols-[1.08fr_1fr] lg:py-36">
          <div>
            <p className={styles.label}>Custom software development</p>
            <h1 className="text-[clamp(2.35rem,5.25vw,4.65rem)] font-bold leading-[1.05] tracking-[-0.05em]">
              You imagine it. <span className="block text-red-600 dark:text-red-400">We engineer it.</span>
            </h1>
            <p className="mt-7 text-xl leading-relaxed sm:text-2xl sm:leading-relaxed">What would you build if the software you needed didn’t exist yet? Bring us the idea, even if it’s only a sketch. We’ll help you work out what’s possible, what to build first and how the pieces fit together.</p>
            <p className={styles.copy}>CYBEXONICS designs and builds custom software for founders and businesses in India and worldwide, from a first prototype to platforms connecting multiple teams and organisations.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#discuss-your-idea" data-software-placement="hero" className={styles.primary}>Discuss your idea <ArrowRight aria-hidden size={18} /></a>
              <a href="#our-work" className={styles.secondary}>Explore our work <ArrowDown aria-hidden size={18} /></a>
            </div>
          </div>
          <ProduceRequest />
        </header>

        <section className={styles.band} aria-labelledby="concept-heading">
          <div className={styles.split}>
            <div>
              <p className={styles.label}>Product concepts inspired by enquiries</p>
              <h2 id="concept-heading">What are you planning to build?</h2>
              <p className={styles.copy}>These are possible designs, not completed projects. Explore how a single decision could shape each product.</p>
            </div>
            <div>
              {concepts.map(([name, idea, question], index) => (
                <details key={name} {...{ name: "concept" }} open={index === 0} className="group border-b border-gray-300 dark:border-neutral-700">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 py-5 text-lg font-semibold group-open:text-red-700 dark:group-open:text-red-300 sm:text-xl [&::-webkit-details-marker]:hidden">
                    {name}<ChevronDown className="shrink-0 group-open:rotate-180" aria-hidden size={20} />
                  </summary>
                  <p className="leading-7 text-gray-700 dark:text-gray-300">{idea}</p>
                  <p className="my-5 border-l-2 border-red-500 pl-4 font-medium leading-7">{question}</p>
                </details>
              ))}
              <a href="#discuss-your-idea" data-software-placement="concepts" className={styles.link}>
                Something completely different? Describe what someone should be able to do with your product.
              </a>
            </div>
          </div>
        </section>

        <section className={styles.wrap}>
          <h2>How much software does your idea need?</h2>
          <p className={styles.copy}>If an existing tool already handles your process, configuring it may be the quickest route. A custom build becomes worth exploring when the rules, customer experience or connections between systems are central to your business.</p>
          <dl className="my-9 divide-y divide-gray-200 border-y dark:divide-neutral-700 dark:border-neutral-700">
            {scope.map(([name, decision, example]) => (
              <div key={name} className="grid gap-2 py-6 md:grid-cols-[1fr_1.2fr_2fr] md:gap-8">
                <dt className="text-lg font-semibold">{name}</dt>
                <dd className="font-medium">{decision}</dd>
                <dd className="leading-7 text-gray-600 dark:text-gray-300">{example}</dd>
              </div>
            ))}
          </dl>
          <p className={styles.copy}>Whether you’re planning a SaaS product, running a marketplace or modernising an internal tool, start with where people work. A <Link className={styles.inline} href="/app-development">mobile application</Link> may suit field staff, while a browser portal helps managers review reports. A shared backend can keep records in sync and connect to your other tools through APIs.</p>
        </section>

        <section id="our-work" className="bg-[#121925] text-white">
          <div className={styles.wrap}>
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-red-300">Delivered projects</p>
            <h2>What we’ve built</h2>
            <div className="mt-10 grid gap-12 md:grid-cols-2">
              {isPublishedStudy(spaProject.href) && <article className={styles.project}>
                <Smartphone aria-hidden className="text-red-300" size={32} />
                <h3>Confidential wellness software</h3>
                <p>Reception needed to recognise returning guests while managers needed reliable revenue records. Staff can find a guest by phone number and record the visit on Android. Managers can review it on the web.</p>
                <p>We stored the amount charged with each visit. When a treatment’s menu price changes, past revenue stays intact.</p>
                <Link href={spaProject.href} data-software-placement="wellness">Read the spa software case study <ArrowRight aria-hidden size={18} /></Link>
                <p><a href={spaProject.demo} target="_blank" rel="noopener noreferrer" data-software-placement="wellness_demo">Try the Spa OS demo <ArrowUpRight aria-hidden size={17} /></a> Use fictional guest details only.</p>
              </article>}
              {isPublishedStudy(worldbox) && <article className={styles.project}>
                <Ship aria-hidden className="text-red-300" size={32} />
                <h3>Worldbox Shipping</h3>
                <p>Customers needed a freight estimate without an exchange of emails. The quotation tool asks whether the shipment is an import or export, then asks for container size for sea freight or weight for air freight.</p>
                <p>We connected the estimator to rates maintained in an admin panel. Staff can update pricing as it changes, edit service pages and publish shipping news without a code change.</p>
                <Link href={worldbox} data-software-placement="shipping">Read the Worldbox case study <ArrowRight aria-hidden size={18} /></Link>
              </article>}
            </div>
          </div>
        </section>

        <section className={styles.split}>
          <div>
            <h2>From the first conversation to launch</h2>
            <p className={styles.copy}>Working remotely? We can agree on meeting times across time zones, choose which milestones need a live demonstration and plan how your team will review the handover.</p>
          </div>
          <ol className="ml-4 space-y-8 border-l border-gray-300 pl-9 dark:border-gray-600">
            {stages.map(([name, detail], i) => (
              <li key={name} className="relative">
                <span className="absolute -left-14 grid size-10 place-items-center rounded-full bg-red-700 text-sm font-semibold text-white">0{i + 1}</span>
                <h3 className="text-xl font-semibold">{name}</h3>
                <p className="mt-2 leading-7 text-gray-600 dark:text-gray-300">{detail}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.band}>
          <div className={styles.wrap}>
            <h2>Questions worth asking before a quote</h2>
            <dl className="mt-9 divide-y divide-gray-200 dark:divide-neutral-700">
              {questions.map(([q, a], i) => (
                <div className="grid gap-3 py-6 md:grid-cols-[2fr_3fr] md:gap-10" key={q}>
                  <dt className="text-lg font-semibold">{q}</dt>
                  <dd className="leading-7 text-gray-700 dark:text-gray-300">{a}
                    {i === 3 && <> <a className={styles.inline} data-software-placement="quote" href="#discuss-your-idea">Request a quotation.</a></>}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="discuss-your-idea" className={styles.split}>
          <div>
            <h2>Tell us what you have in mind</h2>
            <p className={styles.copy}>Start with one sentence. We’ll use it to discuss the next step and prepare a personalised quotation.</p>
            <blockquote className="my-7 border-l-2 border-red-600 pl-5 text-xl font-medium leading-8">“I want to build something for ___ so they can ___. Today, they have to ___.”</blockquote>
            <p id="idea-privacy" className="mb-6 leading-7 text-gray-600 dark:text-gray-300">A general outline is enough. Please leave out private medical records, customer details and commercially sensitive information.</p>
            <a className={styles.primary} data-software-placement="discussion" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer"><MessagesSquare aria-hidden size={20} /> Discuss on WhatsApp</a>
          </div>
          <IdeaForm />
        </section>
        <StudyLinks category="Custom Software" exclude={[spaProject.href, worldbox]} />
      </main>
      <Footer />
    </div>
  )
}
