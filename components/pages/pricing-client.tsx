"use client"

import { trackEvent } from "@/lib/analytics"

import { useState } from "react"
import Link from "next/link"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowRight, Globe, MessageCircle } from "lucide-react"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import SchemaMarkup from "@/components/SchemaMarkup"
import PricingModal from "@/components/PricingModal"
import WebsitePricingCards from "@/components/pricing/website-pricing-cards"
import MobileAppSection from "@/components/pricing/mobile-app-section"
import Cybexonics360Section from "@/components/pricing/cybexonics-360-section"
import PlanFinderSection from "@/components/pricing/plan-finder-modal"
import PricingFaq from "@/components/pricing/pricing-faq"
import {
  PRICING_DISCLAIMER,
  PRICING_FAQS,
  getContactPackageUrl,
  getPricingWhatsAppUrl,
  type PricingPackageLabel,
} from "@/content/pricing"

const QUICK_LINKS = [
  { href: "#website-development", label: "Websites" },
  { href: "#mobile-app-development", label: "Mobile Apps" },
  { href: "#cybexonics-360", label: "Cybexonics 360°" },
  { href: "#pricing-faq", label: "FAQs" },
]

export default function PricingClient() {
  const shouldReduceMotion = useReducedMotion()
  const [selectedPlan, setSelectedPlan] = useState<PricingPackageLabel>(
    "Professional Website (Starting at ₹14,999)"
  )
  const [initialBrief, setInitialBrief] = useState<string>("")
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleSelectPackage = (
    packageLabel: PricingPackageLabel,
    brief = ""
  ) => {
    trackEvent("get_quote_clicked")
    setSelectedPlan(packageLabel)
    setInitialBrief(brief)
    setIsModalOpen(true)
  }

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: PRICING_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  }

  return (
    <div className="min-h-screen bg-[var(--section-white)] text-[#1D1D1F] dark:text-white transition-colors duration-300">
      <SchemaMarkup
        schema={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://www.cybexonics.com",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Pricing",
                item: "https://www.cybexonics.com/pricing",
              },
            ],
          },
          faqSchema,
        ]}
      />
      <Navigation />

      <main>
        {/* SECTION 1 — PRICING PAGE HERO */}
        <section className="relative pt-16 pb-16 md:pt-24 md:pb-20 px-4 sm:px-6 lg:px-8 bg-[var(--section-white)] transition-colors duration-300">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.55 }}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-red-600 dark:text-red-400 mb-4">
                PRICING &amp; PLANS
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-bold tracking-tight leading-[1.08] text-[#1D1D1F] dark:text-white [text-wrap:balance]">
                Choose the Right{" "}
                <span className="bg-gradient-to-r from-red-600 via-red-500 to-red-700 bg-clip-text text-transparent">
                  Investment
                </span>{" "}
                for Your Business.
              </h1>

              <p className="mt-6 text-lg sm:text-xl leading-relaxed text-[#6E6E73] dark:text-[#A1A1A6] max-w-2xl mx-auto">
                From your first website to a complete digital business
                ecosystem, choose a solution that fits your goals, requirements
                and budget.
              </p>

              <p className="mt-4 text-sm sm:text-[15px] font-medium text-[#1D1D1F] dark:text-neutral-200 tracking-tight">
                Transparent pricing. Modern technology. Built around your
                business.
              </p>

              {/* Quick section jump navigation */}
              <nav
                aria-label="Pricing sections"
                className="mt-9 inline-flex flex-wrap items-center justify-center gap-2 rounded-full bg-[#F5F5F7] dark:bg-white/[0.06] p-1.5 ring-1 ring-black/[0.05] dark:ring-white/[0.08]"
              >
                {QUICK_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium text-[#1D1D1F] dark:text-neutral-200 hover:bg-white dark:hover:bg-white/[0.1] transition-colors whitespace-nowrap"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </motion.div>
          </div>
        </section>

        {/* SECTION 2 — WEBSITE DEVELOPMENT */}
        <section
          id="website-development"
          aria-labelledby="website-dev-heading"
          className="relative py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-[var(--section-grey)] transition-colors duration-300"
        >
          {/* Soft white-to-grey vertical transition */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[var(--section-white)] to-transparent"
          />

          <div className="relative z-10 max-w-6xl mx-auto">
            <div className="max-w-2xl mb-12 md:mb-14">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-600 dark:text-red-400 mb-2.5">
                Website Packages
              </p>
              <h2
                id="website-dev-heading"
                className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#1D1D1F] dark:text-white leading-tight"
              >
                Website Development
              </h2>
              <p className="mt-3 text-base sm:text-lg text-[#6E6E73] dark:text-[#A1A1A6]">
                Professional websites built around your business goals.
              </p>
            </div>

            <WebsitePricingCards onSelectPackage={handleSelectPackage} />
          </div>
        </section>

        {/* SECTION 3 — MOBILE APP DEVELOPMENT */}
        <MobileAppSection onSelectPackage={handleSelectPackage} />

        {/* SECTION 4 — CYBEXONICS 360° */}
        <Cybexonics360Section onSelectPackage={handleSelectPackage} />

        {/* SECTION 5 — INTERACTIVE PLAN RECOMMENDATION */}
        <PlanFinderSection onSelectRecommended={handleSelectPackage} />

        {/* SECTION 6 — PRICING DISCLAIMER */}
        <section
          aria-label="Pricing disclaimer"
          className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 bg-[var(--section-white)] transition-colors duration-300"
        >
          <div className="max-w-5xl mx-auto">
            <div className="rounded-2xl bg-[#F5F5F7] dark:bg-[#141417] ring-1 ring-black/[0.06] dark:ring-white/[0.08] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6E6E73] dark:text-[#A1A1A6] mb-2">
                  Pricing Note
                </p>
                <p className="text-sm leading-relaxed text-[#6E6E73] dark:text-[#A1A1A6]">
                  {PRICING_DISCLAIMER}
                </p>
              </div>

              <Link
                href="/uk"
                className="inline-flex items-center gap-2 self-start lg:self-center shrink-0 rounded-full bg-white dark:bg-white/[0.06] ring-1 ring-black/[0.08] dark:ring-white/15 px-4 py-2.5 text-xs sm:text-sm font-medium text-[#1D1D1F] dark:text-neutral-200 hover:ring-red-600/40 transition-all whitespace-nowrap"
              >
                <Globe className="w-4 h-4 text-red-600 dark:text-red-400" aria-hidden="true" />
                <span>Looking for UK enquiries?</span>
              </Link>
            </div>
          </div>
        </section>

        {/* SECTION 7 — FAQ SECTION */}
        <section
          id="pricing-faq"
          aria-labelledby="pricing-faq-heading"
          className="relative py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-[var(--section-grey)] transition-colors duration-300"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[var(--section-white)] to-transparent"
          />

          <div className="relative z-10 max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-600 dark:text-red-400 mb-2.5">
                Frequently Asked Questions
              </p>
              <h2
                id="pricing-faq-heading"
                className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1D1D1F] dark:text-white"
              >
                Answers Before You Invest
              </h2>
              <p className="mt-3 text-base text-[#6E6E73] dark:text-[#A1A1A6] max-w-2xl mx-auto">
                Clear details on website packages, hosting, domains, mobile app
                publishing and Cybexonics 360°.
              </p>
            </div>

            <PricingFaq />

            {/* Final subtle CTA */}
            <div className="mt-12 text-center flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href={getContactPackageUrl("Cybexonics 360° (Custom Pricing)")}
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-red-600 hover:bg-red-700 text-white px-7 py-3.5 text-sm sm:text-[15px] font-semibold shadow-[0_8px_24px_-6px_rgba(220,38,38,0.45)] transition-all whitespace-nowrap"
              >
                <span>Request a Custom Quotation</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <a
                href={getPricingWhatsAppUrl("Custom Quotation")}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white dark:bg-[#141417] ring-1 ring-black/[0.08] dark:ring-white/15 hover:bg-neutral-50 dark:hover:bg-white/[0.08] text-[#1D1D1F] dark:text-white px-6 py-3.5 text-sm sm:text-[15px] font-semibold transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-red-600 dark:text-red-400" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <PricingModal
        isOpen={isModalOpen}
        plan={selectedPlan}
        initialBrief={initialBrief}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  )
}
