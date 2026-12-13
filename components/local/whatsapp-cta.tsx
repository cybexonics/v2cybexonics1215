"use client"

import { MessageCircle, ArrowUpRight } from "lucide-react"
import { trackWhatsAppClick, type WhatsAppPosition } from "@/lib/analytics"
import { cn } from "@/lib/utils"

interface WhatsAppCtaProps {
  page: string
  position: WhatsAppPosition
  label: string
  prefill: string
  variant?: "primary" | "dark" | "light"
  className?: string
}

const WHATSAPP_NUMBER = "919604902393"

export default function WhatsAppCta({
  page,
  position,
  label,
  prefill,
  variant = "primary",
  className,
}: WhatsAppCtaProps) {
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(prefill)}`

  const variantClasses = {
    primary:
      "bg-red-600 hover:bg-red-700 text-white shadow-[0_6px_20px_-4px_rgba(220,38,38,0.45)] hover:shadow-[0_10px_24px_-4px_rgba(220,38,38,0.5)]",
    dark: "bg-[#1D1D1F] hover:bg-neutral-800 text-white shadow-sm dark:bg-white dark:text-[#1D1D1F] dark:hover:bg-neutral-200",
    light:
      "bg-white hover:bg-neutral-100 text-[#1D1D1F] shadow-lg",
  }[variant]

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick(page, position)}
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm sm:text-base font-semibold transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2",
        variantClasses,
        className
      )}
    >
      <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
      <ArrowUpRight
        className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
    </a>
  )
}
