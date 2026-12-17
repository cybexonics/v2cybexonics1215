"use client"

import { useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import {
  ArrowRight,
  Check,
  ChevronDown,
  Gem,
  Info,
  Layers,
  Rocket,
  Star,
  type LucideIcon,
} from "lucide-react"
import {
  WEBSITE_PLANS,
  type PricingPackageLabel,
  type WebsitePlan,
} from "@/content/pricing"

interface WebsitePricingCardsProps {
  onSelectPackage: (packageLabel: PricingPackageLabel) => void
}

const PLAN_ICONS: Record<WebsitePlan["icon"], LucideIcon> = {
  layers: Layers,
  rocket: Rocket,
  gem: Gem,
}

export default function WebsitePricingCards({
  onSelectPackage,
}: WebsitePricingCardsProps) {
  const shouldReduceMotion = useReducedMotion()
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>(
    {}
  )

  const toggleExpand = (id: string) => {
    setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const advancedPlan = WEBSITE_PLANS.find((p) => p.id === "advanced")

  return (
    <div className="pt-4">
      {/*
        CSS Subgrid across 7 shared row tracks on desktop (lg+) guarantees horizontal
        alignment for Titles, Descriptions, Prices, Dividers, Feature Lists, View All
        controls, Best Suited For tags, and CTA buttons without rigid fixed heights.
      */}
      <div className="grid grid-cols-1 gap-y-9 md:max-w-2xl md:mx-auto lg:max-w-none lg:grid-cols-3 lg:gap-x-7 lg:gap-y-0">
        {WEBSITE_PLANS.map((plan: WebsitePlan, index: number) => {
          const Icon = PLAN_ICONS[plan.icon]
          const isExpanded = Boolean(expandedCards[plan.id])
          const initialFeatures = plan.features.slice(
            0,
            plan.initialFeatureCount
          )
          const extraFeatures = plan.features.slice(plan.initialFeatureCount)
          const hasMoreFeatures = extraFeatures.length > 0

          return (
            <motion.article
              key={plan.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.45,
                delay: shouldReduceMotion ? 0 : index * 0.07,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`relative grid lg:row-span-7 lg:grid-rows-subgrid rounded-[26px] px-6 pt-8 pb-7 sm:px-7 transition-[transform,box-shadow] duration-200 ease-out motion-reduce:transition-none md:hover:-translate-y-1 md:motion-reduce:hover:translate-y-0 ${
                plan.recommended
                  ? "bg-gradient-to-b from-red-50/50 via-white to-white dark:from-red-950/25 dark:via-[#141417] dark:to-[#141417] ring-2 ring-red-600/90 dark:ring-red-500/85 shadow-[0_16px_42px_-16px_rgba(220,38,38,0.2)] hover:shadow-[0_22px_50px_-14px_rgba(220,38,38,0.28)] dark:shadow-[0_16px_42px_-16px_rgba(220,38,38,0.28)]"
                  : "bg-white dark:bg-[#141417] ring-1 ring-black/[0.08] dark:ring-white/[0.1] shadow-[0_2px_18px_rgba(0,0,0,0.05)] hover:shadow-[0_14px_32px_rgba(0,0,0,0.09)] dark:shadow-none dark:hover:ring-white/[0.16]"
              }`}
            >
              {/* Top-center overlapping RECOMMENDED badge for Professional */}
              {plan.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-10">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-red-600 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white shadow-[0_6px_16px_-4px_rgba(220,38,38,0.55)] whitespace-nowrap">
                    <Star
                      className="h-3 w-3 fill-current shrink-0"
                      aria-hidden="true"
                    />
                    <span>{plan.badge}</span>
                  </span>
                </div>
              )}

              {/* ROW 1: Icon + Plan Title + Tagline */}
              <div className="flex items-start gap-3.5 pb-3.5">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 ${
                    plan.recommended
                      ? "bg-red-50 dark:bg-red-500/15 text-red-600 dark:text-red-400 ring-red-600/15 dark:ring-red-500/25"
                      : "bg-[#F5F5F7] dark:bg-white/[0.06] text-[#1D1D1F] dark:text-neutral-200 ring-black/[0.06] dark:ring-white/[0.08]"
                  }`}
                >
                  <Icon
                    className="h-5 w-5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="text-[24px] xl:text-[26px] font-bold tracking-tight leading-tight text-[#1D1D1F] dark:text-white">
                    {plan.name}
                  </h3>
                  <p className="mt-0.5 text-[14px] font-medium text-[#52525B] dark:text-[#B4B4BC] leading-snug">
                    {plan.tagline}
                  </p>
                </div>
              </div>

              {/* ROW 2: Concise Description (2–3 lines on desktop) */}
              <div className="pb-5">
                <p className="text-[15px] lg:text-[16px] leading-[1.55] text-[#4B4B52] dark:text-[#B8B8C0]">
                  {plan.description}
                </p>
              </div>

              {/* ROW 3: Price Baseline + Horizontal Divider */}
              <div className="flex flex-col justify-end pb-5 border-b border-black/[0.08] dark:border-white/[0.09]">
                <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#52525B] dark:text-[#A1A1AA] mb-1.5">
                  {plan.pricePrefix ? plan.pricePrefix : "Fixed Base Package"}
                </span>
                <div
                  className={`text-[40px] xl:text-[44px] font-bold tracking-tight tabular-nums leading-[1.05] ${
                    plan.recommended
                      ? "bg-gradient-to-r from-red-600 to-red-500 bg-clip-text text-transparent"
                      : "text-[#1D1D1F] dark:text-white"
                  }`}
                >
                  {plan.price}
                </div>
              </div>

              {/* ROW 4: Feature Heading + Feature List (with smooth expandable extra items) */}
              <div className="pt-5 pb-2">
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#52525B] dark:text-[#A1A1AA] mb-3.5">
                  {plan.featuresHeading}
                </p>

                <ul id={`features-${plan.id}`} className="space-y-2.5">
                  {initialFeatures.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-[15px] leading-[1.45] text-[#1D1D1F] dark:text-neutral-100"
                    >
                      <Check
                        className={`h-4 w-4 shrink-0 mt-[3px] ${
                          plan.recommended
                            ? "text-red-600 dark:text-red-400"
                            : "text-[#1D1D1F] dark:text-neutral-300"
                        }`}
                        strokeWidth={2.25}
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {hasMoreFeatures && (
                  <div
                    id={`extra-features-${plan.id}`}
                    aria-hidden={!isExpanded}
                    className={`grid transition-[grid-template-rows,opacity,margin] duration-200 ease-out motion-reduce:transition-none ${
                      isExpanded
                        ? "grid-rows-[1fr] opacity-100 mt-2.5"
                        : "grid-rows-[0fr] opacity-0 mt-0"
                    }`}
                  >
                    <ul className="overflow-hidden space-y-2.5">
                      {extraFeatures.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-[15px] leading-[1.45] text-[#1D1D1F] dark:text-neutral-100"
                        >
                          <Check
                            className={`h-4 w-4 shrink-0 mt-[3px] ${
                              plan.recommended
                                ? "text-red-600 dark:text-red-400"
                                : "text-[#1D1D1F] dark:text-neutral-300"
                            }`}
                            strokeWidth={2.25}
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* ROW 5: View All Features Control + Horizontal Divider */}
              <div className="pt-1 pb-5 border-b border-black/[0.08] dark:border-white/[0.09] flex items-center">
                {hasMoreFeatures && (
                  <button
                    type="button"
                    onClick={() => toggleExpand(plan.id)}
                    aria-expanded={isExpanded}
                    aria-controls={`extra-features-${plan.id}`}
                    className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2 rounded-md py-1 min-h-11 -my-[7px]"
                  >
                    <span>
                      {isExpanded
                        ? "Show fewer features"
                        : `View all features (+${extraFeatures.length} more)`}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ease-out motion-reduce:transition-none ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                )}
              </div>

              {/* ROW 6: Best Suited For — Compact Non-Interactive Industry Tags */}
              <div className="pt-5 pb-6">
                <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#52525B] dark:text-[#A1A1AA] mb-2.5">
                  Best Suited For
                </p>
                <ul
                  aria-label={`${plan.name} best suited industries`}
                  className="flex flex-wrap gap-1.5"
                >
                  {plan.bestSuitedTags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-md bg-[#F5F5F7] dark:bg-white/[0.06] border border-black/[0.07] dark:border-white/[0.09] px-2.5 py-1 text-[12.5px] font-medium text-[#3F3F46] dark:text-neutral-300 leading-snug select-none"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>

              {/* ROW 7: Bottom-Aligned CTA Button */}
              <div className="self-end">
                <button
                  type="button"
                  onClick={() => onSelectPackage(plan.packageLabel)}
                  className={`group w-full inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-semibold transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2 whitespace-nowrap ${
                    plan.recommended
                      ? "bg-red-600 hover:bg-red-700 text-white shadow-[0_8px_24px_-6px_rgba(220,38,38,0.45)]"
                      : "bg-[#1D1D1F] hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-200 text-white dark:text-[#1D1D1F]"
                  }`}
                >
                  <span>{plan.ctaLabel}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </motion.article>
          )
        })}
      </div>

      {/* Clearly labelled Advanced package pricing disclaimer below the 3 cards */}
      {advancedPlan?.pricingNote && (
        <div
          role="note"
          aria-label="Advanced package pricing note"
          className="mt-6 md:max-w-2xl md:mx-auto lg:max-w-none rounded-2xl bg-white/85 dark:bg-[#141417]/85 ring-1 ring-black/[0.07] dark:ring-white/[0.09] px-5 py-3.5 flex items-start gap-3"
        >
          <Info
            className="h-4 w-4 text-[#52525B] dark:text-[#A1A1AA] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <p className="text-[13.5px] sm:text-[14px] leading-relaxed text-[#4B4B52] dark:text-[#B4B4BC]">
            <span className="font-semibold text-[#1D1D1F] dark:text-white">
              Advanced Package Note:{" "}
            </span>
            {advancedPlan.pricingNote}
          </p>
        </div>
      )}
    </div>
  )
}
