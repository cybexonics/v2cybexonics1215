"use client"

import { useEffect, useState } from "react"
import { MessageCircle, ArrowUpRight } from "lucide-react"
import { trackWhatsAppClick } from "@/lib/analytics"

interface StickyWhatsAppBarProps {
  page: string
  label: string
  prefill: string
}

const WHATSAPP_NUMBER = "919604902393"

export default function StickyWhatsAppBar({
  page,
  label,
  prefill,
}: StickyWhatsAppBarProps) {
  const [isFooterVisible, setIsFooterVisible] = useState(false)

  useEffect(() => {
    const footer = document.querySelector("footer")
    if (!footer || typeof IntersectionObserver === "undefined") return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setIsFooterVisible(entry.isIntersecting)
        }
      },
      { threshold: 0.05 }
    )

    observer.observe(footer)
    return () => observer.disconnect()
  }, [])

  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(prefill)}`

  return (
    <div
      className={`md:hidden fixed inset-x-0 bottom-0 z-40 px-4 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] bg-white/95 dark:bg-[#1D1D1F]/95 backdrop-blur-xl border-t border-black/10 dark:border-white/10 shadow-[0_-8px_24px_rgba(0,0,0,0.08)] transition-all duration-300 motion-reduce:transition-none ${
        isFooterVisible
          ? "translate-y-full opacity-0 pointer-events-none"
          : "translate-y-0 opacity-100"
      }`}
      aria-hidden={isFooterVisible}
    >
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={isFooterVisible ? -1 : 0}
        onClick={() => trackWhatsAppClick(page, "sticky")}
        className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-red-600 hover:bg-red-700 active:scale-[0.98] text-white py-3 px-5 text-sm font-semibold shadow-md transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2"
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>{label}</span>
        <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
      </a>
    </div>
  )
}
