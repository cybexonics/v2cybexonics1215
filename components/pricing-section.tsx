"use client"

import { useState } from "react"
import Link from "next/link"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import PricingModal from "@/components/lazy-pricing-modal"
import WebsitePricingCards from "@/components/pricing/website-pricing-cards"
import type { PricingPackageLabel } from "@/content/pricing"


export default function PricingSection() {
  const shouldReduceMotion = useReducedMotion()
  const [selectedPlan, setSelectedPlan] = useState<PricingPackageLabel>(
    "Professional Website (Starting at ₹14,999)"
  )
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleSelectPackage = (packageLabel: PricingPackageLabel) => {
    setSelectedPlan(packageLabel)
    setIsModalOpen(true)
  }

  return (
    <div className="max-w-6xl mx-auto">
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.55 }}
        viewport={{ once: true }}
        className="text-center mb-14"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-600 dark:text-red-400 mb-3">
          PRICING &amp; PLANS
        </p>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#1D1D1F] dark:text-white mb-4">
          Website Development Plans
        </h2>
        <p className="text-base sm:text-lg text-[#6E6E73] dark:text-[#A1A1A6] max-w-2xl mx-auto">
          Professional websites built around your business goals. Transparent
          pricing and modern technology from day one.
        </p>
      </motion.div>

      <WebsitePricingCards onSelectPackage={handleSelectPackage} />

      <div className="mt-10 rounded-2xl bg-white dark:bg-[#141417] ring-1 ring-black/[0.06] dark:ring-white/[0.1] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-base font-semibold text-[#1D1D1F] dark:text-white">
            Need a Mobile App, Cybexonics 360° or help choosing a plan?
          </p>
          <p className="text-sm text-[#6E6E73] dark:text-[#A1A1A6] mt-0.5">
            Explore Android &amp; iOS development, our 6-step consulting
            ecosystem, and the interactive Plan Finder.
          </p>
        </div>
        <Link
          href="/pricing"
          className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#1D1D1F] hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-200 text-white dark:text-[#1D1D1F] px-6 py-3 text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
        >
          <span>Explore Full Pricing</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>

      <PricingModal
        plan={selectedPlan}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  )
}
