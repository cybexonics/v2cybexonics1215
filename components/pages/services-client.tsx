"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import ServicesGrid from "@/components/services-grid"
import { motion } from "framer-motion"
import SchemaMarkup from "@/components/SchemaMarkup"

const servicesSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Cybexonics IT Services",
  itemListElement: [
    { "@type": "Service", position: 1, name: "Website Development", provider: { "@id": "https://www.cybexonics.com/#organization" } },
    { "@type": "Service", position: 2, name: "Mobile App Development", provider: { "@id": "https://www.cybexonics.com/#organization" } },
    { "@type": "Service", position: 3, name: "SEO Services", provider: { "@id": "https://www.cybexonics.com/#organization" } },
    { "@type": "Service", position: 4, name: "SaaS Development", provider: { "@id": "https://www.cybexonics.com/#organization" } },
    { "@type": "Service", position: 5, name: "UI/UX Design", provider: { "@id": "https://www.cybexonics.com/#organization" } },
    { "@type": "Service", position: 6, name: "AI & Machine Learning", provider: { "@id": "https://www.cybexonics.com/#organization" } },
  ],
}

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.cybexonics.com" },
    { "@type": "ListItem", position: 2, name: "Services", item: "https://www.cybexonics.com/services" },
  ],
}

export default function ServicesClient({ children }: { children?: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-white">
      <SchemaMarkup schema={[servicesSchema, breadcrumbSchema]} />
      <Navigation />
      <main id="main" tabIndex={-1}>

      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              IT Services in{" "}
              <span className="bg-gradient-to-r from-red-500 to-red-600 bg-clip-text text-transparent">
                Pune & Baramati
              </span>
            </h1>

            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Web development, mobile apps, SaaS platforms, SEO & AI solutions
              for businesses in Pune, Baramati, Maharashtra and the UK.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <ServicesGrid showCaseStudy />

      {children}
      </main>
      <Footer />
    </div>
  )
}
