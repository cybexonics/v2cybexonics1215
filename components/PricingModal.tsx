"use client"

import { trackEvent } from "@/lib/analytics"

import { useEffect, useState } from "react"
import Link from "next/link"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  ALL_PACKAGE_LABELS,
  getContactPackageUrl,
  getPricingWhatsAppUrl,
  type PricingPackageLabel,
} from "@/content/pricing"
import { Check, Loader2, MessageCircle, X } from "lucide-react"

const planOptions = [
  "Essential Website (₹9,999)",
  "Professional Website (Starting at ₹14,999)",
  "Advanced Website (Starting at ₹21,999)",
  "Android Application (Starting at ₹75,000)",
  "iOS Application (Starting at ₹99,000)",
  "Android + iOS Application (Custom Pricing)",
  "Cybexonics 360° (Custom Pricing)",
] as const

const budgetOptions = [
  "Under ₹15,000",
  "₹15,000 – ₹25,000",
  "₹25,000 – ₹75,000",
  "₹75,000 – ₹1,50,000",
  "Above ₹1,50,000",
  "Need Consultation",
] as const

const sourceOptions = ["Google", "Social Media", "Referral", "Other"] as const

const countryCodes = [
  { value: "+91", label: "India (+91)" },
  { value: "+44", label: "United Kingdom (+44)" },
  { value: "+1", label: "United States (+1)" },
  { value: "+61", label: "Australia (+61)" },
  { value: "+49", label: "Germany (+49)" },
]

type BudgetValue = (typeof budgetOptions)[number]
type SourceValue = (typeof sourceOptions)[number]

type PricingFormValues = {
  name: string
  email: string
  countryCode: string
  phone: string
  business: string
  selectedPlan: PricingPackageLabel
  projectBrief: string
  budget: BudgetValue
  source: SourceValue
}

const formSchema = z.object({
  name: z.string().trim().min(1, "Full name is required"),
  email: z.string().trim().email("Enter a valid email address"),
  countryCode: z.string().trim().min(1, "Country code is required"),
  phone: z.string().trim().min(1, "Phone number is required"),
  business: z.string().optional(),
  selectedPlan: z.enum(planOptions, {
    errorMap: () => ({ message: "Select a package" }),
  }),
  projectBrief: z
    .string()
    .trim()
    .min(10, "Please share a few details about your project (at least 10 characters)"),
  budget: z.enum(budgetOptions, {
    errorMap: () => ({ message: "Select a budget range" }),
  }),
  source: z.enum(sourceOptions, {
    errorMap: () => ({ message: "Select how you heard about us" }),
  }),
})

function defaultBudgetForPlan(plan: PricingPackageLabel): BudgetValue {
  if (plan.startsWith("Essential")) return "Under ₹15,000"
  if (plan.startsWith("Professional")) return "₹15,000 – ₹25,000"
  if (plan.startsWith("Advanced")) return "₹25,000 – ₹75,000"
  if (plan.startsWith("Android Application") || plan.startsWith("iOS Application")) {
    return "₹75,000 – ₹1,50,000"
  }
  return "Need Consultation"
}

interface PricingModalProps {
  isOpen: boolean
  plan: PricingPackageLabel
  initialBrief?: string
  onClose: () => void
}

export default function PricingModal({
  isOpen,
  plan,
  initialBrief = "",
  onClose,
}: PricingModalProps) {
  const shouldReduceMotion = useReducedMotion()
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
  } = useForm<PricingFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      countryCode: "+91",
      phone: "",
      business: "",
      selectedPlan: plan,
      projectBrief: initialBrief,
      budget: defaultBudgetForPlan(plan),
      source: sourceOptions[0],
    },
  })

  const [submitState, setSubmitState] = useState<"idle" | "submitting" | "success">("idle")
  const [submissionError, setSubmissionError] = useState("")

  const watchedPlan = watch("selectedPlan") || plan
  const watchedBrief = watch("projectBrief") || initialBrief

  useEffect(() => {
    if (!isOpen) return

    reset({
      name: "",
      email: "",
      countryCode: "+91",
      phone: "",
      business: "",
      selectedPlan: plan,
      projectBrief: initialBrief,
      budget: defaultBudgetForPlan(plan),
      source: sourceOptions[0],
    })
    setSubmissionError("")
    setSubmitState("idle")
  }, [isOpen, plan, initialBrief, reset])

  useEffect(() => {
    if (!isOpen) return
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose()
      }
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    document.addEventListener("keydown", handleEsc)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener("keydown", handleEsc)
    }
  }, [isOpen, onClose])

  const onSubmit = async (data: PricingFormValues) => {
    setSubmissionError("")
    setSubmitState("submitting")

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          phone: `${data.countryCode} ${data.phone}`,
          form_type: "pricing",
        }),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result?.error || "Unable to submit your enquiry. Please try again.")
      }

      if (result?.success === true) trackEvent("generate_lead")
      setSubmitState("success")
    } catch (error: unknown) {
      const message =
        error instanceof Error
          ? error.message
          : "Unable to submit your enquiry. Please try again."
      setSubmissionError(message)
      setSubmitState("idle")
    }
  }

  const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose()
    }
  }

  const selectClass =
    "flex h-10 w-full rounded-xl border border-black/15 dark:border-white/15 bg-white dark:bg-[#1C1C21] px-3 py-2 text-sm text-[#1D1D1F] dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-1"

  const inputClass =
    "h-10 rounded-xl border-black/15 dark:border-white/15 bg-white dark:bg-[#1C1C21] text-[#1D1D1F] dark:text-white placeholder:text-neutral-400 focus-visible:ring-red-600"

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/65 backdrop-blur-sm p-3 sm:p-6 sm:items-center overflow-y-auto"
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
          onClick={handleBackdropClick}
        >
          <motion.div
            className="relative w-full max-w-2xl overflow-hidden rounded-[28px] bg-white dark:bg-[#141417] text-[#1D1D1F] dark:text-white ring-1 ring-black/10 dark:ring-white/15 shadow-[0_32px_90px_-24px_rgba(0,0,0,0.45)] max-h-[92vh] flex flex-col"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.24, ease: "easeOut" }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="pricing-modal-title"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-black/[0.08] dark:border-white/[0.1] px-6 py-5 sm:px-8 shrink-0">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-600 dark:text-red-400">
                  Cybexonics Project Enquiry
                </p>
                <h2
                  id="pricing-modal-title"
                  className="mt-1 text-xl sm:text-2xl font-bold tracking-tight text-[#1D1D1F] dark:text-white"
                >
                  Request Your Tailored Quotation
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F5F5F7] dark:bg-white/[0.08] text-[#1D1D1F] dark:text-neutral-200 transition hover:bg-neutral-200 dark:hover:bg-white/[0.14] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="px-6 py-6 sm:px-8 overflow-y-auto flex-1">
              {submitState === "success" ? (
                <div className="rounded-2xl bg-[#F5F5F7] dark:bg-white/[0.04] p-8 text-center">
                  <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-red-600/10 text-red-600 dark:text-red-400">
                    <Check className="h-7 w-7" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#1D1D1F] dark:text-white">
                    Enquiry Received
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#6E6E73] dark:text-[#A1A1A6]">
                    Thank you for reaching out about{" "}
                    <span className="font-semibold text-[#1D1D1F] dark:text-white">
                      {watchedPlan}
                    </span>
                    . Our team will review your requirements and get in touch shortly.
                  </p>
                  <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <Button
                      className="w-full sm:w-auto rounded-full bg-red-600 hover:bg-red-700 text-white px-7"
                      onClick={onClose}
                    >
                      Done
                    </Button>
                    <a
                      href={getPricingWhatsAppUrl(watchedPlan, watchedBrief || undefined)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white dark:bg-white/10 ring-1 ring-black/10 dark:ring-white/15 px-6 py-2.5 text-sm font-semibold text-[#1D1D1F] dark:text-white hover:bg-neutral-100 dark:hover:bg-white/15 transition-colors"
                    >
                      <MessageCircle className="h-4 w-4 text-red-600 dark:text-red-400" />
                      <span>Continue on WhatsApp</span>
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  {submissionError ? (
                    <div className="rounded-2xl border border-red-500/30 bg-red-50 dark:bg-red-950/30 p-4 text-sm text-red-700 dark:text-red-200">
                      <p>{submissionError}</p>
                      <p className="mt-1 text-xs opacity-90">
                        You can also reach us directly via{" "}
                        <a
                          href={getPricingWhatsAppUrl(watchedPlan, watchedBrief || undefined)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold underline underline-offset-2"
                        >
                          WhatsApp
                        </a>{" "}
                        or on our{" "}
                        <Link
                          href={getContactPackageUrl(watchedPlan, watchedBrief || undefined)}
                          onClick={onClose}
                          className="font-semibold underline underline-offset-2"
                        >
                          Contact Page
                        </Link>
                        .
                      </p>
                    </div>
                  ) : null}

                  {/* Selected Package */}
                  <label className="block space-y-1.5 text-sm font-medium text-[#1D1D1F] dark:text-neutral-200">
                    <span>Selected Package</span>
                    <select className={selectClass} {...register("selectedPlan")}>
                      {ALL_PACKAGE_LABELS.map((value) => (
                        <option key={value} value={value}>
                          {value}
                        </option>
                      ))}
                    </select>
                    {errors.selectedPlan ? (
                      <p className="text-xs text-red-600 dark:text-red-400">
                        {errors.selectedPlan.message}
                      </p>
                    ) : null}
                  </label>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block space-y-1.5 text-sm font-medium text-[#1D1D1F] dark:text-neutral-200">
                      <span>Full Name *</span>
                      <Input
                        placeholder="Your full name"
                        className={inputClass}
                        aria-invalid={errors.name ? "true" : "false"}
                        {...register("name")}
                      />
                      {errors.name ? (
                        <p className="text-xs text-red-600 dark:text-red-400">
                          {errors.name.message}
                        </p>
                      ) : null}
                    </label>

                    <label className="block space-y-1.5 text-sm font-medium text-[#1D1D1F] dark:text-neutral-200">
                      <span>Email Address *</span>
                      <Input
                        type="email"
                        placeholder="you@company.com"
                        className={inputClass}
                        aria-invalid={errors.email ? "true" : "false"}
                        {...register("email")}
                      />
                      {errors.email ? (
                        <p className="text-xs text-red-600 dark:text-red-400">
                          {errors.email.message}
                        </p>
                      ) : null}
                    </label>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-[0.85fr_1.15fr]">
                    <label className="block space-y-1.5 text-sm font-medium text-[#1D1D1F] dark:text-neutral-200">
                      <span>Country Code</span>
                      <select className={selectClass} {...register("countryCode")}>
                        {countryCodes.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="block space-y-1.5 text-sm font-medium text-[#1D1D1F] dark:text-neutral-200">
                      <span>Phone Number *</span>
                      <Input
                        type="tel"
                        placeholder="98765 43210"
                        className={inputClass}
                        aria-invalid={errors.phone ? "true" : "false"}
                        {...register("phone")}
                      />
                      {errors.phone ? (
                        <p className="text-xs text-red-600 dark:text-red-400">
                          {errors.phone.message}
                        </p>
                      ) : null}
                    </label>
                  </div>

                  <label className="block space-y-1.5 text-sm font-medium text-[#1D1D1F] dark:text-neutral-200">
                    <span>Company / Business Name</span>
                    <Input
                      placeholder="Your business or organization"
                      className={inputClass}
                      {...register("business")}
                    />
                  </label>

                  <label className="block space-y-1.5 text-sm font-medium text-[#1D1D1F] dark:text-neutral-200">
                    <span>Project Requirements *</span>
                    <Textarea
                      placeholder="Tell us about your business goals, pages, features or timeline..."
                      rows={4}
                      className="rounded-xl border-black/15 dark:border-white/15 bg-white dark:bg-[#1C1C21] text-[#1D1D1F] dark:text-white placeholder:text-neutral-400 focus-visible:ring-red-600"
                      aria-invalid={errors.projectBrief ? "true" : "false"}
                      {...register("projectBrief")}
                    />
                    {errors.projectBrief ? (
                      <p className="text-xs text-red-600 dark:text-red-400">
                        {errors.projectBrief.message}
                      </p>
                    ) : null}
                  </label>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block space-y-1.5 text-sm font-medium text-[#1D1D1F] dark:text-neutral-200">
                      <span>Approximate Budget</span>
                      <select className={selectClass} {...register("budget")}>
                        {budgetOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="block space-y-1.5 text-sm font-medium text-[#1D1D1F] dark:text-neutral-200">
                      <span>How did you hear about us?</span>
                      <select className={selectClass} {...register("source")}>
                        {sourceOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-t border-black/[0.07] dark:border-white/[0.08]">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#6E6E73] dark:text-[#A1A1A6]">
                      <a
                        href={getPricingWhatsAppUrl(watchedPlan, watchedBrief || undefined)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-semibold text-[#1D1D1F] dark:text-white hover:text-red-600 dark:hover:text-red-400 transition-colors"
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-red-600 dark:text-red-400" />
                        <span>Enquire on WhatsApp</span>
                      </a>
                      <span aria-hidden="true" className="text-neutral-300 dark:text-neutral-700">
                        |
                      </span>
                      <Link
                        href={getContactPackageUrl(watchedPlan, watchedBrief || undefined)}
                        onClick={onClose}
                        className="font-medium hover:text-[#1D1D1F] dark:hover:text-white underline underline-offset-4"
                      >
                        Open full contact page
                      </Link>
                    </div>

                    <Button
                      type="submit"
                      className="inline-flex items-center justify-center rounded-full bg-red-600 px-7 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_-6px_rgba(220,38,38,0.45)] transition hover:bg-red-700 whitespace-nowrap"
                      disabled={submitState === "submitting"}
                    >
                      {submitState === "submitting" ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending...
                        </>
                      ) : (
                        "Send Enquiry"
                      )}
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
