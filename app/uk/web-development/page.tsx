import { isPublishedStudy } from "@/content/case-studies"
import Link from "next/link"
import { UK, meta, Guide, freight } from "../shared"

const slug = "web-development"
export const metadata = meta(slug, "Website Development for UK Businesses",
  "Decide whether to improve an existing website, rebuild it or add a customer portal. See how a freight website handles quotation requests.")

export default function Page() {
  return (
    <UK slug={slug}
      heading="Website development for UK businesses"
      intro="What does a visitor need to decide before they contact you? A freight customer might check whether a route is available and how to request a rate. A homeowner might look for evidence of similar work nearby."
      action="Discuss my website"
      questions={[
        ["When is a redesign justified?","Watch a customer try to find a service and enquire. If the same navigation problem blocks several tasks, test a new layout with those customers."],
        ["How do we protect useful URLs?","Inventory pages with visits or incoming links. Keep working addresses where possible and permanently redirect changed ones to the closest equivalent. Test each destination."],
        ["What will I need to edit content?","Ask for an editor account, a short guide and a practice session using your own text and images. Agree which layout changes require developer help."],
      ]}
    >
      {isPublishedStudy(freight) && <section>
        <strong>Delivered in India · Worldbox Shipping</strong>
        <h2>What should a freight customer have to know?</h2>
        <p>On the Worldbox website, a visitor can choose import or export, select air or sea freight and enter the relevant shipment details. Someone sending a parcel by air can work with its weight without having to pick a container. They can use the estimate as a starting point when asking the team for a quotation.</p>
        <Link href={freight}>See the Worldbox website journey</Link>
      </section>}
      <Guide title="Keep the website, rebuild it or add a portal?" rows={[
        ["Retain", "If editors can update services easily, start with the slowest mobile page. Compress heavy images, check keyboard access and test the form with a screen reader."],
        ["Rebuild", "If a shared template stops editors adding useful examples or makes every form hard to use, test one replacement page before moving the rest."],
        ["Extend", "If returning customers need to check orders, keep public pages open. Add a signed-in portal and agree how it will exchange updates with your order system."],
      ]} />
      <section className="rounded-2xl bg-slate-50 p-6">
        <h2>Launch and handover checklist</h2>
        <ul className="mb-4 list-disc space-y-3 pl-5">
          <li>Confirm who controls the domain, renewals and hosting account.</li>
          <li>Ask an editor to change a service, preview it on a phone and undo the change.</li>
          <li>Check redirects, page speed and consent settings. Give the owner access to analytics.</li>
          <li>Follow a test enquiry into the inbox and CRM. Agree who investigates failed delivery.</li>
          <li>Name the person responsible for updates and backups, and agree a restore test.</li>
        </ul>
        <Link href="/uk/seo-services">Check search visibility after launch</Link>
      </section>
    </UK>
  )
}
