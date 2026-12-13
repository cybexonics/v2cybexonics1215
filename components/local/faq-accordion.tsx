"use client"

import { useState } from "react"
import Link from "next/link"
import { ChevronDown } from "lucide-react"
import type { LocalFaqItem } from "@/content/local/baramati/types"

interface FaqAccordionProps {
  faqs: LocalFaqItem[]
}

export default function FaqAccordion({ faqs }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index))
  }

  return (
    <div className="divide-y divide-black/10 dark:divide-white/10 rounded-[28px] md:rounded-[32px] bg-[#FFFFFF] dark:bg-[#1D1D1F] ring-1 ring-black/5 dark:ring-white/10 shadow-[0_2px_20px_rgba(0,0,0,0.06)] overflow-hidden">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index
        const panelId = `faq-panel-${index}`
        const buttonId = `faq-button-${index}`

        return (
          <div key={faq.question} className="px-6 sm:px-8">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(index)}
                className="w-full py-5 sm:py-6 flex items-center justify-between gap-4 text-left text-[17px] sm:text-lg font-semibold text-[#1D1D1F] dark:text-white hover:text-red-600 dark:hover:text-red-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-inset rounded-lg"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 shrink-0 text-[#6E6E73] dark:text-[#A1A1A6] transition-transform duration-300 motion-reduce:transition-none ${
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
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
                isOpen
                  ? "grid-rows-[1fr] opacity-100 pb-6"
                  : "grid-rows-[0fr] opacity-0 pb-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="text-[15px] sm:text-base leading-relaxed text-[#6E6E73] dark:text-[#A1A1A6]">
                  {faq.answerSegments.map((seg, segIdx) =>
                    seg.href ? (
                      <Link
                        key={`${seg.href}-${segIdx}`}
                        href={seg.href}
                        className="font-medium text-red-600 dark:text-red-400 underline decoration-red-600/30 underline-offset-4 hover:decoration-red-600 transition-colors"
                      >
                        {seg.text}
                      </Link>
                    ) : (
                      <span key={segIdx}>{seg.text}</span>
                    )
                  )}
                </p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
