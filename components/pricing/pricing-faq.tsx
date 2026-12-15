"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { PRICING_FAQS } from "@/content/pricing"

export default function PricingFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index))
  }

  return (
    <div className="divide-y divide-black/[0.08] dark:divide-white/[0.1] rounded-[28px] bg-white dark:bg-[#141417] ring-1 ring-black/[0.06] dark:ring-white/[0.1] shadow-[0_2px_20px_rgba(0,0,0,0.05)] overflow-hidden">
      {PRICING_FAQS.map((faq, index) => {
        const isOpen = openIndex === index
        const panelId = `pricing-faq-panel-${index}`
        const buttonId = `pricing-faq-button-${index}`

        return (
          <div key={faq.question} className="px-6 sm:px-8">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(index)}
                className="w-full py-5 sm:py-6 flex items-center justify-between gap-4 text-left text-base sm:text-[17px] font-semibold text-[#1D1D1F] dark:text-white hover:text-red-600 dark:hover:text-red-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-inset rounded-lg"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 shrink-0 text-[#6E6E73] dark:text-[#A1A1A6] transition-transform duration-200 motion-reduce:transition-none ${
                    isOpen ? "rotate-180 text-red-600 dark:text-red-400" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none ${
                isOpen
                  ? "grid-rows-[1fr] opacity-100 pb-6"
                  : "grid-rows-[0fr] opacity-0 pb-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="text-[15px] leading-relaxed text-[#6E6E73] dark:text-[#A1A1A6] pr-4">
                  {faq.answer}
                </p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
