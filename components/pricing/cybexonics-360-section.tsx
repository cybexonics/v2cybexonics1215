"use client"

import { useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import {
  ArrowRight,
  BarChart3,
  Check,
  Compass,
  Cpu,
  Layers,
  MessageCircle,
  Rocket,
  Search,
  type LucideIcon,
} from "lucide-react"
import {
  CYBEXONICS_360_DATA,
  getPricingWhatsAppUrl,
  type PricingPackageLabel,
  type ProcessStep360,
} from "@/content/pricing"

interface Cybexonics360SectionProps {
  onSelectPackage: (packageLabel: PricingPackageLabel) => void
}

const STEP_ICONS: Record<ProcessStep360["icon"], LucideIcon> = {
  compass: Compass,
  search: Search,
  "bar-chart": BarChart3,
  layers: Layers,
  cpu: Cpu,
  rocket: Rocket,
}

export default function Cybexonics360Section({
  onSelectPackage,
}: Cybexonics360SectionProps) {
  const shouldReduceMotion = useReducedMotion()
  const [activeStepIndex, setActiveStepIndex] = useState<number>(1) // Highlight "We Investigate" initially

  return (
    <section
      id="cybexonics-360"
      aria-labelledby="cybexonics-360-heading"
      className="relative overflow-hidden py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-[#09090B] text-white"
    >
      {/* Subtle architectural grid & restrained red radial accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[520px] rounded-full bg-red-600/[0.11] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 w-[420px] h-[420px] rounded-full bg-red-900/[0.12] blur-[120px]"
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Top Executive Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-12 mb-14 border-b border-white/[0.1]">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.5 }}
            className="lg:col-span-8"
          >
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] mb-4">
              <span className="text-red-400">{CYBEXONICS_360_DATA.eyebrow}</span>
              <span aria-hidden="true" className="text-neutral-600">
                /
              </span>
              <span className="text-white">{CYBEXONICS_360_DATA.serviceName}</span>
            </div>

            <h2
              id="cybexonics-360-heading"
              className="text-3xl sm:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.08] text-white [text-wrap:balance]"
            >
              We <span className="text-white underline decoration-red-500/70 decoration-2 underline-offset-8">Investigate</span>{" "}
              Before You{" "}
              <span className="bg-gradient-to-r from-red-500 via-red-400 to-red-600 bg-clip-text text-transparent">
                {CYBEXONICS_360_DATA.headingHighlight}
              </span>
            </h2>

            <p className="mt-5 text-lg sm:text-xl font-medium text-neutral-200 tracking-tight">
              {CYBEXONICS_360_DATA.supportingHeading}
            </p>

            <p className="mt-4 text-base leading-relaxed text-neutral-300 max-w-2xl">
              Every business is different. Before we build anything, we take the
              time to understand your business,{" "}
              <span className="text-white font-medium">investigate</span> your
              challenges and identify where your technology{" "}
              <span className="text-white font-medium">investment</span> can
              deliver the greatest value.
            </p>
          </motion.div>

          {/* Service Summary & Custom Pricing Callout */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.5,
              delay: shouldReduceMotion ? 0 : 0.1,
            }}
            className="lg:col-span-4 rounded-[24px] border border-white/[0.12] bg-white/[0.03] p-6 sm:p-7"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-red-400 mb-2">
              {CYBEXONICS_360_DATA.serviceName}
            </p>
            <p className="text-sm leading-relaxed text-neutral-300 mb-5">
              {CYBEXONICS_360_DATA.serviceSummary}
            </p>
            <div className="pt-4 border-t border-white/[0.1] flex items-baseline justify-between gap-4">
              <span className="text-xs uppercase tracking-[0.16em] text-neutral-400">
                Investment
              </span>
              <span className="text-2xl font-bold tracking-tight text-white">
                {CYBEXONICS_360_DATA.pricingLabel}
              </span>
            </div>
          </motion.div>
        </div>

        {/* 6-Step Interactive Process Timeline */}
        <div className="mb-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-400 mb-2">
                Our Consulting Methodology
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Six Steps from Investigation to Connected Execution
              </h3>
            </div>
            <p className="text-xs text-neutral-400">
              Select any stage to inspect the focus
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {CYBEXONICS_360_DATA.steps.map((step, index) => {
              const Icon = STEP_ICONS[step.icon]
              const isActive = activeStepIndex === index
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveStepIndex(index)}
                  onMouseEnter={() => setActiveStepIndex(index)}
                  aria-pressed={isActive}
                  className={`text-left h-full rounded-[24px] p-6 sm:p-7 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 ${
                    isActive
                      ? "bg-white/[0.07] border border-red-500/60 shadow-[0_12px_36px_-14px_rgba(220,38,38,0.3)]"
                      : "bg-white/[0.025] border border-white/[0.08] hover:border-white/20"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span
                      className={`text-xs font-semibold uppercase tracking-[0.18em] tabular-nums ${
                        isActive ? "text-red-400" : "text-neutral-400"
                      }`}
                    >
                      STEP {step.number}
                    </span>
                    <span
                      className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                        isActive
                          ? "bg-red-600 text-white"
                          : "bg-white/[0.06] text-neutral-300"
                      }`}
                    >
                      <Icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                  </div>

                  <h4 className="text-lg sm:text-xl font-semibold tracking-tight text-white mb-2.5">
                    {step.title}
                  </h4>

                  <p className="text-sm leading-relaxed text-neutral-300">
                    {step.description}
                  </p>
                </button>
              )
            })}
          </div>
        </div>

        {/* What Your Solution Can Include + Best Suited For & CTA */}
        <div className="rounded-[28px] border border-white/[0.1] bg-white/[0.03] p-7 sm:p-10">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-400 mb-2">
              Connected Capabilities
            </p>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              {CYBEXONICS_360_DATA.capabilitiesHeading}
            </h3>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4 pb-8 mb-8 border-b border-white/[0.1]">
            {CYBEXONICS_360_DATA.capabilities.map((capability) => (
              <li
                key={capability}
                className="flex items-start gap-3 text-[15px] text-neutral-200"
              >
                <Check
                  className="w-4 h-4 text-red-500 shrink-0 mt-1"
                  strokeWidth={2.25}
                  aria-hidden="true"
                />
                <span>{capability}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-400 mb-1.5">
                Best Suited For
              </p>
              <p className="text-sm sm:text-[15px] leading-relaxed text-neutral-300">
                {CYBEXONICS_360_DATA.bestSuitedFor}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() =>
                  onSelectPackage(CYBEXONICS_360_DATA.packageLabel)
                }
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-red-600 hover:bg-red-700 text-white px-7 py-3.5 text-sm sm:text-[15px] font-semibold shadow-[0_10px_28px_-6px_rgba(220,38,38,0.5)] transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B] whitespace-nowrap"
              >
                <span>{CYBEXONICS_360_DATA.ctaLabel}</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
              <a
                href={getPricingWhatsAppUrl(CYBEXONICS_360_DATA.packageLabel)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white/[0.07] hover:bg-white/[0.12] text-white border border-white/15 px-5 py-3.5 text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-red-400" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
