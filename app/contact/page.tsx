import { buildMetadata } from "@/lib/seo"

import ContactClient from "@/components/pages/contact-client"

export const metadata = buildMetadata({
  path: "/contact", title: "Contact Our IT Team in Baramati, Pune",
  description: "Get in touch with Cybexonics IT Consultants. Office in Baramati, Pune. Call +91 9604902393 or email us for a free project consultation.",
})

export default function ContactPage() {
  return <ContactClient />
}
