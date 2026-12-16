"use client"

import { trackEvent } from "@/lib/analytics"

import { useEffect, useState } from "react"
import Link from "next/link"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Compass,
  Info,
  MessageCircle,
  RotateCcw,
  X,
} from "lucide-react"
import {
  PLAN_FINDER_QUESTIONS,
  getContactPackageUrl,
  getPricingWhatsAppUrl,
  recommendPlan,
  type BudgetOption,
  type BusinessTypeOption,
  type FeatureOption,
  type PlanFinderAnswers,
  type PricingPackageLabel,
  type SolutionTypeOption,
} from "@/content/pricing"

interface PlanFinderSectionProps {
  onSelectRecommended?: (
    packageLabel: PricingPackageLabel,
    summary?: string
  ) => void
}

const INITIAL_ANSWERS: PlanFinderAnswers = {
  solution: "",
  business: "",
  features: [],
  budget: "",
}

export default function PlanFinderSection({
  onSelectRecommended,
}: PlanFinderSectionProps) {
  const shouldReduceMotion = useReducedMotion()
  const [isOpen, setIsOpen] = useState(false)
  const [step, setStep] = useState<number>(1) // 1..4 = questions, 5 = recommendation
  const [answers, setAnswers] = useState<PlanFinderAnswers>(INITIAL_ANSWERS)

  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false)
      }
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    document.addEventListener("keydown", handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [isOpen])

  const handleRestart = () => {
    trackEvent("calculator_started")
    setAnswers(INITIAL_ANSWERS)
    setStep(1)
  }

  const handleOpen = () => {
    if (step === 1) trackEvent("calculator_started")
    setIsOpen(true)
  }

  const toggleFeature = (feature: FeatureOption) => {
    setAnswers((prev) => ({
      ...prev,
      features: prev.features.includes(feature)
        ? prev.features.filter((f) => f !== feature)
        : [...prev.features, feature],
    }))
  }

  const canProceed =
    (step === 1 && answers.solution !== "") ||
    (step === 2 && answers.business !== "") ||
    step === 3 ||
    (step === 4 && answers.budget !== "")

  const recommendation = step === 5 ? recommendPlan(answers) : null
  const progressPercent = step === 5 ? 100 : (step / 4) * 100

  return (
    <>
      {/* Compact Trigger Section */}
      <section
        aria-labelledby="plan-finder-heading"
        className="py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-[var(--section-grey)] transition-colors duration-300"
      >
        <div className="max-w-5xl mx-auto">
          <div className="rounded-[28px] bg-white dark:bg-[#141417] ring-1 ring-black/[0.06] dark:ring-white/[0.1] shadow-[0_2px_20px_rgba(0,0,0,0.05)] p-8 sm:p-10 md:p-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-600 dark:text-red-400 mb-2.5">
                Interactive Plan Advisor
              </p>
              <h2
                id="plan-finder-heading"
                className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1D1D1F] dark:text-white mb-2.5"
              >
                Not Sure Which Plan Is Right for You?
              </h2>
              <p className="text-[15px] sm:text-base leading-relaxed text-[#6E6E73] dark:text-[#A1A1A6]">
                Answer a few quick questions about your business, and we&apos;ll
                help you find the right solution.
              </p>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                onClick={handleOpen}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-red-600 hover:bg-red-700 text-white px-7 py-3.5 text-sm sm:text-[15px] font-semibold shadow-[0_8px_24px_-6px_rgba(220,38,38,0.45)] transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2 whitespace-nowrap w-full sm:w-auto"
              >
                <Compass className="w-4 h-4" aria-hidden="true" />
                <span>Find My Plan</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Responsive Multi-Step Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            onClick={(e: React.MouseEvent<HTMLDivElement>) => {
              if (e.target === e.currentTarget) setIsOpen(false)
            }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/65 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="plan-finder-modal-title"
              initial={
                shouldReduceMotion ? false : { opacity: 0, y: 24, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                shouldReduceMotion
                  ? undefined
                  : { opacity: 0, y: 16, scale: 0.98 }
              }
              transition={{ duration: shouldReduceMotion ? 0 : 0.22 }}
              className="relative w-full max-w-2xl rounded-[28px] bg-white dark:bg-[#141417] text-[#1D1D1F] dark:text-white ring-1 ring-black/10 dark:ring-white/15 shadow-[0_32px_90px_-24px_rgba(0,0,0,0.45)] overflow-hidden max-h-[90vh] flex flex-col"
            >
              {/* Modal Header */}
              <div className="px-6 sm:px-8 pt-6 pb-5 border-b border-black/[0.07] dark:border-white/[0.08]">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-600 dark:text-red-400">
                      {step <= 4
                        ? `Question ${step} of 4`
                        : "Recommended Solution"}
                    </p>
                    <h3
                      id="plan-finder-modal-title"
                      className="mt-1 text-xl sm:text-2xl font-bold tracking-tight text-[#1D1D1F] dark:text-white"
                    >
                      {step === 1 && "What type of solution do you need?"}
                      {step === 2 && "What type of business do you operate?"}
                      {step === 3 && "What features do you require?"}
                      {step === 4 &&
                        "What is your approximate investment budget?"}
                      {step === 5 && "Your Recommended Plan"}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close plan finder"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F5F5F7] dark:bg-white/[0.08] text-[#1D1D1F] dark:text-neutral-200 hover:bg-neutral-200 dark:hover:bg-white/[0.14] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Progress Bar */}
                <div
                  className="mt-4 h-1.5 w-full rounded-full bg-neutral-200 dark:bg-white/10 overflow-hidden"
                  role="progressbar"
                  aria-valuenow={progressPercent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className="h-full rounded-full bg-red-600 transition-[width] duration-300 ease-out"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              {/* Modal Body */}
              <div className="px-6 sm:px-8 py-6 overflow-y-auto flex-1">
                {step === 1 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {PLAN_FINDER_QUESTIONS.solutions.map(
                      (option: SolutionTypeOption) => {
                        const selected = answers.solution === option
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() =>
                              setAnswers((prev) => ({
                                ...prev,
                                solution: option,
                              }))
                            }
                            aria-pressed={selected}
                            className={`flex items-center justify-between gap-3 text-left rounded-2xl px-4 py-4 text-sm sm:text-[15px] font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 ${
                              selected
                                ? "bg-red-600 text-white shadow-sm"
                                : "bg-[#F5F5F7] dark:bg-white/[0.05] text-[#1D1D1F] dark:text-neutral-100 hover:bg-neutral-200/75 dark:hover:bg-white/[0.1]"
                            }`}
                          >
                            <span>{option}</span>
                            {selected && (
                              <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                            )}
                          </button>
                        )
                      }
                    )}
                  </div>
                )}

                {step === 2 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {PLAN_FINDER_QUESTIONS.businesses.map(
                      (option: BusinessTypeOption) => {
                        const selected = answers.business === option
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() =>
                              setAnswers((prev) => ({
                                ...prev,
                                business: option,
                              }))
                            }
                            aria-pressed={selected}
                            className={`flex items-center justify-between gap-3 text-left rounded-2xl px-4 py-4 text-sm sm:text-[15px] font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 ${
                              selected
                                ? "bg-red-600 text-white shadow-sm"
                                : "bg-[#F5F5F7] dark:bg-white/[0.05] text-[#1D1D1F] dark:text-neutral-100 hover:bg-neutral-200/75 dark:hover:bg-white/[0.1]"
                            }`}
                          >
                            <span>{option}</span>
                            {selected && (
                              <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                            )}
                          </button>
                        )
                      }
                    )}
                  </div>
                )}

                {step === 3 && (
                  <div>
                    <p className="text-sm text-[#6E6E73] dark:text-[#A1A1A6] mb-4">
                      Select all features that apply to your project.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {PLAN_FINDER_QUESTIONS.features.map(
                        (option: FeatureOption) => {
                          const selected = answers.features.includes(option)
                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() => toggleFeature(option)}
                              aria-pressed={selected}
                              className={`flex items-center justify-between gap-3 text-left rounded-2xl px-4 py-3.5 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 ${
                                selected
                                  ? "bg-red-600 text-white shadow-sm"
                                  : "bg-[#F5F5F7] dark:bg-white/[0.05] text-[#1D1D1F] dark:text-neutral-100 hover:bg-neutral-200/75 dark:hover:bg-white/[0.1]"
                              }`}
                            >
                              <span>{option}</span>
                              <span
                                className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 border ${
                                  selected
                                    ? "bg-white text-red-600 border-white"
                                    : "border-black/20 dark:border-white/25"
                                }`}
                              >
                                {selected && (
                                  <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                                )}
                              </span>
                            </button>
                          )
                        }
                      )}
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {PLAN_FINDER_QUESTIONS.budgets.map(
                      (option: BudgetOption) => {
                        const selected = answers.budget === option
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() =>
                              setAnswers((prev) => ({
                                ...prev,
                                budget: option,
                              }))
                            }
                            aria-pressed={selected}
                            className={`flex items-center justify-between gap-3 text-left rounded-2xl px-4 py-4 text-sm sm:text-[15px] font-medium tabular-nums transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 ${
                              selected
                                ? "bg-red-600 text-white shadow-sm"
                                : "bg-[#F5F5F7] dark:bg-white/[0.05] text-[#1D1D1F] dark:text-neutral-100 hover:bg-neutral-200/75 dark:hover:bg-white/[0.1]"
                            }`}
                          >
                            <span>{option}</span>
                            {selected && (
                              <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                            )}
                          </button>
                        )
                      }
                    )}
                  </div>
                )}

                {step === 5 && recommendation && (
                  <div className="space-y-6">
                    {/* Recommendation Summary Card */}
                    <div className="rounded-2xl bg-[#F5F5F7] dark:bg-white/[0.04] ring-1 ring-black/[0.06] dark:ring-white/[0.08] p-6">
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 mb-4 border-b border-black/[0.07] dark:border-white/[0.08]">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-red-600 dark:text-red-400 mb-1">
                            Recommended Package
                          </p>
                          <h4 className="text-2xl font-bold tracking-tight text-[#1D1D1F] dark:text-white">
                            {recommendation.packageName}
                          </h4>
                        </div>
                        <div className="sm:text-right">
                          <p className="text-xs uppercase tracking-[0.12em] text-[#6E6E73] dark:text-[#A1A1A6]">
                            Investment
                          </p>
                          <p className="text-xl font-bold text-red-600 dark:text-red-400 tabular-nums">
                            {recommendation.startingPrice}
                          </p>
                        </div>
                      </div>

                      <div className="mb-5">
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6E6E73] dark:text-[#A1A1A6] mb-1.5">
                          Why This Package Fits
                        </p>
                        <p className="text-sm sm:text-[15px] leading-relaxed text-[#1D1D1F] dark:text-neutral-200">
                          {recommendation.whyItFits}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6E6E73] dark:text-[#A1A1A6] mb-3">
                          Relevant Features
                        </p>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {recommendation.relevantFeatures.map((feat) => (
                            <li
                              key={feat}
                              className="flex items-start gap-2.5 text-sm text-[#1D1D1F] dark:text-neutral-200"
                            >
                              <Check
                                className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5"
                                strokeWidth={2.25}
                                aria-hidden="true"
                              />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Polite Budget Advisory when features exceed selected budget */}
                    {recommendation.budgetAdvisory && (
                      <div className="rounded-2xl bg-red-50/80 dark:bg-red-950/30 ring-1 ring-red-600/20 dark:ring-red-500/30 p-4 flex items-start gap-3">
                        <Info
                          className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <p className="text-sm leading-relaxed text-[#1D1D1F] dark:text-neutral-200">
                          {recommendation.budgetAdvisory}
                        </p>
                      </div>
                    )}

                    {/* Result CTAs */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                      <Link
                        href={getContactPackageUrl(
                          recommendation.packageLabel,
                          recommendation.summaryText
                        )}
                        onClick={() => setIsOpen(false)}
                        className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-red-600 hover:bg-red-700 text-white px-6 py-3.5 text-sm sm:text-[15px] font-semibold transition-colors whitespace-nowrap"
                      >
                        <span>Contact Us</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>

                      {onSelectRecommended && (
                        <button
                          type="button"
                          onClick={() => {
                            setIsOpen(false)
                            onSelectRecommended(
                              recommendation.packageLabel,
                              recommendation.summaryText
                            )
                          }}
                          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1D1D1F] hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-200 text-white dark:text-[#1D1D1F] px-5 py-3.5 text-sm font-semibold transition-colors whitespace-nowrap"
                        >
                          <span>Quick Quote</span>
                        </button>
                      )}

                      <a
                        href={getPricingWhatsAppUrl(
                          recommendation.packageLabel,
                          recommendation.summaryText
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F5F5F7] dark:bg-white/[0.08] hover:bg-neutral-200 dark:hover:bg-white/[0.14] text-[#1D1D1F] dark:text-white px-5 py-3.5 text-sm font-semibold transition-colors whitespace-nowrap"
                      >
                        <MessageCircle
                          className="w-4 h-4 text-red-600 dark:text-red-400"
                          aria-hidden="true"
                        />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                )}
              </div>

              {/* Modal Footer Controls */}
              <div className="px-6 sm:px-8 py-4 border-t border-black/[0.07] dark:border-white/[0.08] flex items-center justify-between gap-4 bg-[#FAFAFB] dark:bg-[#101013]">
                <div className="flex items-center gap-2">
                  {step > 1 && (
                    <button
                      type="button"
                      onClick={() => setStep((s) => Math.max(1, s - 1))}
                      className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium text-[#1D1D1F] dark:text-neutral-200 hover:bg-black/[0.05] dark:hover:bg-white/[0.08] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
                    >
                      <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                      <span>Back</span>
                    </button>
                  )}

                  {step > 1 && (
                    <button
                      type="button"
                      onClick={handleRestart}
                      className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Restart</span>
                    </button>
                  )}
                </div>

                {step <= 4 ? (
                  <button
                    type="button"
                    disabled={!canProceed}
                    onClick={() => {
                      if (step === 4) trackEvent("calculator_completed")
                      setStep((s) => s + 1)
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-red-600 hover:bg-red-700 disabled:opacity-40 disabled:cursor-not-allowed text-white px-6 py-2.5 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 whitespace-nowrap"
                  >
                    <span>{step === 4 ? "View Recommendation" : "Next"}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-white transition-colors"
                  >
                    Close
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
