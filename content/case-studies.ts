import { spaProject } from "./spa-project"

export const categories = ["App Development", "Custom Software", "Website Development", "SEO, AEO and GEO"] as const
export type Category = typeof categories[number]
export type Study = {
  href: string
  title: string
  summary: string
  outcome: string
  categories: Category[]
  image: string
  alt: string
} & ({ status: "published"; modified: string; published?: string } | { status: "draft" })

export const worldbox = "/blog/how-we-built-worldbox-shipping-case-study"
export const records: Study[] = [
  {
    status: "published", modified: "2026-12-17",
    href: spaProject.href, title: spaProject.title,
    summary: "Reception staff record a visit on Android. Managers review the same payment on the web.",
    outcome: "The original charge stays on the visit even if a treatment price changes.",
    categories: ["App Development", "Custom Software"],
    image: spaProject.image, alt: "Android check-in and web revenue report for the same example visit",
  },
  {
    status: "published", published: "2026-04-19", modified: "2026-12-17",
    href: worldbox, title: "Worldbox Shipping freight calculator",
    summary: "Air shipments use weight. Sea shipments use container size. One form guides customers through both routes.",
    outcome: "Staff can update rates in the administration panel without editing the website code.",
    categories: ["Website Development", "Custom Software"],
    image: "/images/worldbox-study.png", alt: "Worldbox Shipping case study on freight estimates and rate management",
  },
]

export const studies = records.filter((s): s is Extract<Study, {status: "published"}> =>
  s.status === "published" && /^\/(case-studies|blog)\/[a-z0-9-]+$/.test(s.href))

export const lastChange = studies.reduce((latest, s) => s.modified > latest ? s.modified : latest, "2026-12-17")

export const isPublishedStudy = (href: string) => studies.some(study => study.href === href)
