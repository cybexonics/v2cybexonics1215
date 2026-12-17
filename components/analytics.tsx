"use client"

import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import { chooseAnalytics, consent, syncAnalytics, trackLink } from "@/lib/analytics"

export default function Analytics() {
  const path = usePathname()
  const [choice, setChoice] = useState<string | null>("blocked")
  useEffect(() => {
    const update = () => {
      setChoice(consent())
      syncAnalytics(path)
    }
    update()
    window.addEventListener("analytics-choice", update)
    window.addEventListener("storage", update)
    document.addEventListener("click", trackLink, true)
    return () => {
      window.removeEventListener("analytics-choice", update)
      window.removeEventListener("storage", update)
      document.removeEventListener("click", trackLink, true)
    }
  }, [path])

  if (choice === "blocked" || (choice && path !== "/privacy-policy")) return null
  return (
    <aside aria-label="Analytics preferences" className="fixed bottom-4 left-4 z-[100] max-w-[min(22rem,90vw)] rounded-xl bg-slate-950 p-4 text-sm text-white shadow-lg">
      Allow Google Analytics cookies to measure visits and interactions? Change your choice at{" "}
      <a className="underline" href="/privacy-policy">Privacy Policy</a>.
      <div className="mt-3 flex gap-3">
        <button className="min-h-11 min-w-11 rounded border px-3 py-1" aria-pressed={choice === "yes"} onClick={() => chooseAnalytics(true)}>Allow</button>
        <button className="min-h-11 min-w-11 rounded border px-3 py-1" aria-pressed={choice === "no"} onClick={() => chooseAnalytics(false)}>Decline</button>
      </div>
    </aside>
  )
}
