"use client"

import { useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import {
  ArrowRight,
  Check,
  ChevronRight,
  MessageCircle,
  ShieldCheck,
  Smartphone,
} from "lucide-react"
import {
  MOBILE_APP_DATA,
  getPricingWhatsAppUrl,
  type MobilePlatformOption,
  type PricingPackageLabel,
} from "@/content/pricing"

interface MobileAppSectionProps {
  onSelectPackage: (packageLabel: PricingPackageLabel) => void
}

function AndroidIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M17.523 15.341a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Zm-11.046 0a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Zm11.405-6.02 1.997-3.46a.416.416 0 0 0-.152-.567.416.416 0 0 0-.568.152L17.122 8.98a12.13 12.13 0 0 0-5.122-1.12 12.13 12.13 0 0 0-5.122 1.12L4.841 5.446a.416.416 0 0 0-.568-.152.416.416 0 0 0-.152.567l1.997 3.46C2.688 11.186.343 14.658 0 18.761h24c-.344-4.103-2.688-7.575-6.118-9.44Z" />
    </svg>
  )
}

function AppleIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43Zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45Z" />
    </svg>
  )
}

function PhoneMockupsVisual({
  activePlatform,
}: {
  activePlatform: MobilePlatformOption["platform"]
}) {
  return (
    <div
      className="relative flex items-center justify-center py-4 sm:py-6 select-none"
      aria-hidden="true"
    >
      {/* Subtle architectural backdrop halo */}
      <div className="pointer-events-none absolute inset-x-6 inset-y-8 rounded-[32px] bg-gradient-to-br from-neutral-100 via-white to-red-50/60 dark:from-white/[0.04] dark:via-white/[0.02] dark:to-red-950/20 border border-black/[0.05] dark:border-white/[0.06]" />

      <div className="relative z-10 flex items-end justify-center gap-3 sm:gap-5">
        {/* Android Device Frame */}
        <div
          className={`w-[152px] sm:w-[178px] rounded-[28px] p-2 bg-[#141417] ring-1 transition-all duration-300 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.35)] ${
            activePlatform === "android" || activePlatform === "both"
              ? "ring-red-500/60 -translate-y-1.5"
              : "ring-white/15 opacity-80"
          }`}
        >
          <div className="rounded-[21px] bg-white dark:bg-[#1D1D21] p-3.5 space-y-3 overflow-hidden">
            {/* Punch-hole camera */}
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-semibold text-neutral-400 tabular-nums">
                9:41
              </span>
              <div className="w-2 h-2 rounded-full bg-neutral-900 dark:bg-black" />
              <AndroidIcon className="w-3 h-3 text-neutral-700 dark:text-neutral-300" />
            </div>

            {/* App Header */}
            <div className="space-y-1">
              <div className="text-[10px] font-medium text-neutral-400">
                Android App
              </div>
              <div className="text-xs font-bold text-[#1D1D1F] dark:text-white tracking-tight">
                Live Operations
              </div>
            </div>

            {/* Clean UI metric card */}
            <div className="rounded-xl bg-[#1D1D1F] dark:bg-black p-2.5 text-white">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[9px] text-neutral-400">Active Orders</span>
                <span className="text-[9px] font-semibold text-red-400">
                  Play Store
                </span>
              </div>
              <div className="flex items-end gap-1 h-8">
                {[38, 56, 48, 72, 64, 88, 78].map((h, i) => (
                  <div
                    key={i}
                    style={{ height: `${h}%` }}
                    className={`flex-1 rounded-sm ${
                      i === 5 ? "bg-red-500" : "bg-white/20"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* List rows */}
            <div className="space-y-2">
              <div className="flex items-center justify-between rounded-lg bg-neutral-100 dark:bg-white/[0.05] px-2.5 py-2">
                <span className="h-1.5 w-14 rounded bg-neutral-300 dark:bg-neutral-600" />
                <span className="h-1.5 w-6 rounded bg-red-500/80" />
              </div>
              <div className="flex items-center justify-between rounded-lg bg-neutral-100 dark:bg-white/[0.05] px-2.5 py-2">
                <span className="h-1.5 w-16 rounded bg-neutral-300 dark:bg-neutral-600" />
                <span className="h-1.5 w-8 rounded bg-neutral-400 dark:bg-neutral-500" />
              </div>
            </div>

            {/* Bottom pill indicator */}
            <div className="pt-1 flex justify-center">
              <div className="w-10 h-1 rounded-full bg-neutral-300 dark:bg-neutral-700" />
            </div>
          </div>
        </div>

        {/* iOS Device Frame */}
        <div
          className={`w-[158px] sm:w-[186px] rounded-[32px] p-2 bg-[#0B0B0D] ring-1 transition-all duration-300 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.42)] ${
            activePlatform === "ios" || activePlatform === "both"
              ? "ring-red-500/65 -translate-y-3"
              : "ring-white/15 opacity-80"
          }`}
        >
          <div className="rounded-[24px] bg-[#FAFAFC] dark:bg-[#18181B] p-3.5 space-y-3 overflow-hidden">
            {/* Dynamic Island */}
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-semibold text-neutral-500 tabular-nums">
                9:41
              </span>
              <div className="w-11 h-2.5 rounded-full bg-black" />
              <AppleIcon className="w-3 h-3 text-neutral-800 dark:text-neutral-200" />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[10px] font-medium text-neutral-400">
                  iOS App
                </div>
                <div className="text-xs font-bold text-[#1D1D1F] dark:text-white tracking-tight">
                  Customer Portal
                </div>
              </div>
              <div className="w-6 h-6 rounded-lg bg-red-600 text-white flex items-center justify-center">
                <Smartphone className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Booking / Action Card */}
            <div className="rounded-xl border border-black/[0.06] dark:border-white/[0.08] bg-white dark:bg-[#222227] p-2.5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[9.5px] font-semibold text-[#1D1D1F] dark:text-white">
                  App Store Ready
                </span>
                <ShieldCheck className="w-3.5 h-3.5 text-red-600" />
              </div>
              <div className="space-y-1.5">
                <div className="h-1.5 w-full rounded bg-neutral-200 dark:bg-neutral-700" />
                <div className="h-1.5 w-3/4 rounded bg-neutral-200 dark:bg-neutral-700" />
              </div>
              <div className="h-6 rounded-lg bg-red-600 flex items-center justify-center">
                <span className="text-[9px] font-semibold text-white tracking-wide">
                  Book Now
                </span>
              </div>
            </div>

            {/* Secondary cards */}
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg bg-white dark:bg-white/[0.05] border border-black/[0.05] dark:border-white/[0.06] p-2 space-y-1">
                <div className="h-1.5 w-8 rounded bg-neutral-300 dark:bg-neutral-600" />
                <div className="h-1.5 w-10 rounded bg-neutral-200 dark:bg-neutral-700" />
              </div>
              <div className="rounded-lg bg-white dark:bg-white/[0.05] border border-black/[0.05] dark:border-white/[0.06] p-2 space-y-1">
                <div className="h-1.5 w-9 rounded bg-red-500/70" />
                <div className="h-1.5 w-7 rounded bg-neutral-200 dark:bg-neutral-700" />
              </div>
            </div>

            {/* Home bar */}
            <div className="pt-1 flex justify-center">
              <div className="w-12 h-1 rounded-full bg-neutral-900/25 dark:bg-white/25" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function MobileAppSection({
  onSelectPackage,
}: MobileAppSectionProps) {
  const shouldReduceMotion = useReducedMotion()
  const [selectedPlatform, setSelectedPlatform] = useState<MobilePlatformOption>(
    MOBILE_APP_DATA.platforms[0]
  )

  return (
    <section
      id="mobile-app-development"
      aria-labelledby="mobile-app-heading"
      className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-[var(--section-white)] transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto">
        {/* Top split: Copy + Device Mockups */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-14">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.5 }}
            className="lg:col-span-7"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-600 dark:text-red-400 mb-3">
              {MOBILE_APP_DATA.eyebrow}
            </p>
            <h2
              id="mobile-app-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#1D1D1F] dark:text-white leading-[1.12] [text-wrap:balance]"
            >
              {MOBILE_APP_DATA.headingPrefix}{" "}
              <span className="bg-gradient-to-r from-red-600 via-red-500 to-red-700 bg-clip-text text-transparent">
                {MOBILE_APP_DATA.headingHighlight}
              </span>
            </h2>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#6E6E73] dark:text-[#A1A1A6] max-w-2xl">
              {MOBILE_APP_DATA.description}
            </p>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.55,
              delay: shouldReduceMotion ? 0 : 0.08,
            }}
            className="lg:col-span-5"
          >
            <PhoneMockupsVisual activePlatform={selectedPlatform.platform} />
          </motion.div>
        </div>

        {/* Three Platform Pricing Options */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14">
          {MOBILE_APP_DATA.platforms.map((option) => {
            const isSelected = selectedPlatform.id === option.id
            return (
              <div
                key={option.id}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedPlatform(option)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault()
                    setSelectedPlatform(option)
                  }
                }}
                aria-pressed={isSelected}
                className={`group cursor-pointer rounded-[24px] p-6 sm:p-7 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2 ${
                  isSelected
                    ? "bg-white dark:bg-[#141417] ring-2 ring-red-600/85 shadow-[0_12px_32px_-12px_rgba(220,38,38,0.2)]"
                    : "bg-[#F5F5F7] dark:bg-[#141417]/70 ring-1 ring-black/[0.06] dark:ring-white/[0.08] hover:bg-white dark:hover:bg-[#141417]"
                }`}
              >
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="inline-flex items-center gap-2 text-[#1D1D1F] dark:text-white">
                    {(option.platform === "android" ||
                      option.platform === "both") && (
                      <span className="w-10 h-10 rounded-xl bg-white dark:bg-white/[0.07] ring-1 ring-black/[0.06] dark:ring-white/10 flex items-center justify-center text-[#1D1D1F] dark:text-white">
                        <AndroidIcon className="w-5 h-5" />
                      </span>
                    )}
                    {(option.platform === "ios" ||
                      option.platform === "both") && (
                      <span className="w-10 h-10 rounded-xl bg-white dark:bg-white/[0.07] ring-1 ring-black/[0.06] dark:ring-white/10 flex items-center justify-center text-[#1D1D1F] dark:text-white">
                        <AppleIcon className="w-5 h-5" />
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      setSelectedPlatform(option)
                      onSelectPackage(option.packageLabel)
                    }}
                    className="text-xs font-semibold text-red-600 dark:text-red-400 hover:underline underline-offset-4 whitespace-nowrap"
                  >
                    Select
                  </button>
                </div>

                <h3 className="text-xl font-bold tracking-tight text-[#1D1D1F] dark:text-white mb-2">
                  {option.title}
                </h3>

                <div className="min-h-[16px]">
                  {option.pricePrefix ? (
                    <span className="text-xs font-medium uppercase tracking-[0.12em] text-[#6E6E73] dark:text-[#A1A1A6]">
                      {option.pricePrefix}
                    </span>
                  ) : (
                    <span className="text-xs font-medium uppercase tracking-[0.12em] text-[#6E6E73] dark:text-[#A1A1A6]">
                      {option.sublabel}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-[#1D1D1F] dark:text-white tabular-nums">
                  {option.price}
                </p>
              </div>
            )
          })}
        </div>

        {/* Development Journey Strip: Design -> Develop -> Test -> Debug -> Publish */}
        <div className="rounded-[28px] bg-[#F5F5F7] dark:bg-[#141417] ring-1 ring-black/[0.05] dark:ring-white/[0.08] p-7 sm:p-10 mb-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 pb-8 border-b border-black/[0.07] dark:border-white/[0.08]">
            <div className="max-w-2xl">
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1D1D1F] dark:text-white mb-2.5">
                {MOBILE_APP_DATA.supportingHeading}
              </h3>
              <p className="text-[15px] sm:text-base leading-relaxed text-[#6E6E73] dark:text-[#A1A1A6]">
                {MOBILE_APP_DATA.supportingDescription}
              </p>
            </div>

            {/* Journey Steps */}
            <ol
              aria-label="Mobile app development journey"
              className="flex flex-wrap items-center gap-2 sm:gap-2.5"
            >
              {MOBILE_APP_DATA.journey.map((stage, idx) => (
                <li key={stage} className="inline-flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-xl bg-white dark:bg-white/[0.06] ring-1 ring-black/[0.06] dark:ring-white/10 px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#1D1D1F] dark:text-white">
                    <span className="text-red-600 dark:text-red-400 tabular-nums">
                      0{idx + 1}
                    </span>
                    <span>{stage}</span>
                  </span>
                  {idx < MOBILE_APP_DATA.journey.length - 1 && (
                    <ChevronRight
                      className="w-4 h-4 text-[#6E6E73] dark:text-neutral-500 shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </li>
              ))}
            </ol>
          </div>

          {/* Complete Features Grid */}
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6E6E73] dark:text-[#A1A1A6] mb-5">
              End-to-End Scope Included
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-3.5">
              {MOBILE_APP_DATA.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-3 text-[15px] text-[#1D1D1F] dark:text-neutral-200"
                >
                  <Check
                    className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-1"
                    strokeWidth={2.25}
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Best Suited For + CTA */}
          <div className="pt-7 border-t border-black/[0.07] dark:border-white/[0.08] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6E6E73] dark:text-[#A1A1A6] mb-1.5">
                Best Suited For
              </p>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#6E6E73] dark:text-[#A1A1A6]">
                {MOBILE_APP_DATA.bestSuitedFor}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onSelectPackage(selectedPlatform.packageLabel)}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-red-600 hover:bg-red-700 text-white px-7 py-3.5 text-sm sm:text-[15px] font-semibold shadow-[0_8px_24px_-6px_rgba(220,38,38,0.45)] transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2 whitespace-nowrap"
              >
                <span>{MOBILE_APP_DATA.ctaLabel}</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
              <a
                href={getPricingWhatsAppUrl(selectedPlatform.packageLabel)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white dark:bg-white/[0.08] hover:bg-neutral-100 dark:hover:bg-white/[0.12] text-[#1D1D1F] dark:text-white ring-1 ring-black/[0.08] dark:ring-white/15 px-5 py-3.5 text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-red-600 dark:text-red-400" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Store disclaimer */}
        <p className="text-xs sm:text-[13px] leading-relaxed text-[#6E6E73] dark:text-[#A1A1A6] max-w-3xl">
          {MOBILE_APP_DATA.disclaimer}
        </p>
      </div>
    </section>
  )
}
