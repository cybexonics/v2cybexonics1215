import { isPublishedStudy } from "@/content/case-studies"
import { spaProject } from "@/content/spa-project"
import Link from "next/link"
import { UK, meta, Guide } from "../shared"

const slug = "app-development"
export const metadata = meta(slug, "Mobile App Development for UK Businesses",
  "Plan an Android or iPhone app, decide what belongs in the first release and see how a mobile app can work with a web dashboard.")

export default function Page() {
  return (
    <UK slug={slug}
      heading="Mobile app development for UK businesses"
      intro="What should someone be able to do on their phone that they can’t do easily today? Start with that task. It often tells us more about the first release than a long list of features."
      action="Discuss my app idea"
      questions={[
        ["Which platform comes first?","Check what your first users carry. A pilot with company-issued Android phones may answer the main question before you commit to iPhone support."],
        ["What should I prepare for the store?","Gather screenshots, a description, support details, privacy information and a way for reviewers to try restricted features. Agree who checks and submits the listing."],
        ["Who handles updates?","Set out who holds the developer accounts, pays store fees and tests updates after launch. Ask which fixes and operating system changes are included."],
      ]}
    >
      <Guide title="Where should the first task live?" rows={[
        ["Mobile website", "Someone following a booking link once a year can finish in their browser without installing anything."],
        ["Native app", "If field staff rely on a particular scanner or background function, test it on their actual Android handsets or iPhones before choosing a platform."],
        ["Cross-platform app", "When both groups follow the same steps, a shared interface may suit them. Check permissions and notifications separately on each operating system."],
      ]} />
      <section className="rounded-2xl bg-slate-50 p-6">
        <strong>Illustrative concept · Meeting requests</strong>
        <h2>One appointment, three views</h2>
        <p>A doctor offers a free slot. A medical representative requests it on a phone. A coordinator sees the pending request in a web queue and can suggest a different time. All three views read the same appointment record, so the old time no longer appears available once reserved.</p>
        <p className="mt-4">If your existing portal can read and update that record with the right permissions, keep it for the coordinator. You could trial the other two views behind separate sign-ins before commissioning several apps. <Link href="/uk/bespoke-software-development">Explore access and approval rules</Link>.</p>
      </section>
      {isPublishedStudy(spaProject.href) && <section>
        <strong>Delivered in India</strong>
        <h2>From reception to a manager’s screen</h2>
        <p>In our spa software, reception records a visit and the amount charged on Android. The manager can check that visit on the web without asking staff to retype the bill. <Link href={spaProject.href}>Follow a visit through the system</Link>.</p>
      </section>}
    </UK>
  )
}
