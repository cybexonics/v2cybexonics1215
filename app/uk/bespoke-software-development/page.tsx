import { isPublishedStudy } from "@/content/case-studies"
import Link from "next/link"
import { UK, meta, Guide, freight } from "../shared"

const slug = "bespoke-software-development"
export const metadata = meta(slug, "Bespoke Software Development for UK Businesses",
  "Explore how a product idea can become a working platform. Compare a prototype, an integration and a bespoke build, with a real freight quotation example.")

export default function Page() {
  return (
    <UK slug={slug}
      heading="Bespoke software for the way your business works"
      intro="An exporter needs 500 kg of produce. One grower can supply 300 kg and another can cover the rest. Who confirms the order, and what happens if the second offer changes? Those decisions shape the software."
      action="Talk through my software idea"
      questions={[
        ["Who should have access?","List who can view, change, approve and export each record. Try the same actions as a user from a different organisation to check the boundaries."],
        ["Can existing data move across?","Start with field names and anonymised samples. Check missing references and duplicates, then compare totals after a trial import."],
        ["What comes with the handover?","Agree rights to the source code, repository access, third-party licences, deployment instructions and documentation in the quotation."],
      ]}
    >
      <Guide label="Illustrative concept · Produce marketplace" title="A shortfall before confirmation" rows={[
        ["Grower", "The second grower reduces the offer from 200 kg to 150 kg. Keep the earlier quantity in the change history."],
        ["Exporter", "The available total falls to 450 kg. Block confirmation of the full order and invite another grower to offer the missing 50 kg."],
        ["Buyer", "Show the quantity still outstanding. Only mark the order confirmed when the exporter has secured all 500 kg or the buyer has accepted a smaller order."],
      ]} />
      {isPublishedStudy(freight) && <section className="border-l-4 border-red-600 pl-6">
        <strong>Delivered in India · Worldbox Shipping</strong>
        <h2>Which rules should staff be able to change?</h2>
        <p>For Worldbox, air freight depends on weight while sea freight uses container size. We built those choices into the calculator and gave staff a panel to update the rates it uses. Changing a price and changing the way a shipment is measured are different jobs. <Link href={freight}>Read about the calculator and administration panel</Link>.</p>
      </section>}
      <Guide title="How much needs building?" rows={[
        ["Adapt", "If a standard CRM already handles your sales process, try adding an approval stage before replacing it."],
        ["Connect", "If sales and dispatch trust their own tools, pass confirmed orders between them. Decide which system can cancel an order."],
        ["Prototype", "If growers and exporters disagree about when an offer becomes binding, walk them through the shortfall on a clickable sketch."],
        ["Build", "A marketplace or multi-role SaaS product may need custom rules to keep each organisation’s records separate. If suppliers work away from a desk, consider a mobile view."],
      ]} />
      <section><Link href="/uk/app-development">Decide whether suppliers need an app</Link></section>
    </UK>
  )
}
