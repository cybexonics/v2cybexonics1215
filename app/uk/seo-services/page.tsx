import StudyLinks from "@/components/study-links"
import Link from "next/link"
import { UK, meta, Guide } from "../shared"

const slug = "seo-services"
export const metadata = meta(slug, "SEO Services for UK Businesses",
  "Work out why a website attracts the wrong visitors or too few enquiries. Explore technical SEO, local visibility and how to measure qualified leads.")

export default function Page() {
  return (
    <UK slug={slug}
      heading="SEO services for UK businesses"
      intro="A page can attract plenty of visits and still bring in very little work. Start by looking at what people searched for, which page they reached and whether they made an enquiry."
      action="Discuss my website’s search visibility"
      questions={[
        ["What does a first review cover?","Pick one service you want more enquiries for. Trace its search results, page access, internal links and mobile journey through to the inbox."],
        ["Does location matter?","A nearby repair query calls for genuine coverage details. A nationwide supply query may turn on delivery options and product specifications."],
        ["How will we judge progress?","Agree what counts as a qualified enquiry. Compare relevant clicks and suitable enquiries against a baseline, allowing for seasonality and changes to tracking."],
      ]}
    >
      <section>
        <h2>Where does the enquiry journey break?</h2>
        <table className="w-full table-fixed text-left text-sm sm:text-base [&_td]:p-2 [&_th]:p-2 [&_tr]:border-b [&_tr]:align-top [overflow-wrap:anywhere]">
          <thead className="bg-slate-900 text-white"><tr><th>Symptom</th><th>First check</th><th>Next action</th></tr></thead>
          <tbody>{[
            ["Few relevant impressions", "Is the page indexed and linked from a related service?", "Fix access issues and answer the question customers actually ask."],
            ["Seen but rarely clicked", "Compare the query with the title and offer shown in search.", "Make the service and who it suits clear in the title and opening lines."],
            ["Visits but few enquiries", "Try the form on a phone. Check the proof on the page and the tracking.", "Test delivery to the inbox before adding more articles."],
            ["Poor local visibility", "Check real service areas and eligibility for business listings.", "Correct inconsistent details. Only use addresses where the business genuinely operates."],
          ].map(([issue, check, action]) => <tr key={issue}><th scope="row">{issue}</th><td>{check}</td><td>{action}</td></tr>)}</tbody>
        </table>
      </section>
      <Guide label="Illustrative report · Fields to compare" title="Which visits led to useful conversations?" rows={[
        ["Search Console", "Period, search query, landing page, impressions and clicks. Group similar requests by service."],
        ["Consented GA4 events", "Landing page, quotation clicks and successful submissions. Visitors who decline analytics leave gaps."],
        ["Sales review", "Service requested, area covered and whether the enquiry was suitable. Compare totals over the same period. A search query cannot tell you which individual rang."],
      ]} />
      <section>When the problem starts after the click, <Link href="/uk/web-development">review the website and enquiry path</Link>.</section>
      <StudyLinks category="SEO, AEO and GEO" uk />
    </UK>
  )
}
