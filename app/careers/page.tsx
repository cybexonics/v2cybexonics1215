import { buildMetadata } from "@/lib/seo"

import CareersClient from "@/components/pages/careers-client"

export const metadata = buildMetadata({
  path: "/careers", title: "IT Careers in Baramati and Pune, India",
  description: "Looking for web development, design or marketing internships & jobs? Join Cybexonics — a fast-growing IT company in Baramati, Pune. Apply now.",
})

export default function CareersPage() {
  return <CareersClient />
}
