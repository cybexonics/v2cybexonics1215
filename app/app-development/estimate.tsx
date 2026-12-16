"use client"

import { useRef, useState, type FormEvent } from "react"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { trackAppInteraction, trackEvent } from "@/lib/analytics"

const fields = [
  ["name", "Full name", "text", "name"],
  ["business", "Business name (optional)", "text", "organization"],
  ["email", "Email address", "email", "email"],
  ["phone", "Phone or WhatsApp", "tel", "tel"],
  ["country", "Country", "text", "country-name"],
  ["budget", "Budget and currency (optional)", "text", "off"],
]
const control = "mt-2 w-full rounded-xl border border-gray-400 bg-transparent p-3 text-base font-normal focus:outline-red-600 dark:bg-neutral-900"

export default function Estimate() {
  const started = useRef(false)
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle")

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === "sending") return
    const data = new FormData(event.currentTarget)
    const read = (key: string) => String(data.get(key) || "").trim()
    setStatus("sending")
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: read("name"), business: read("business"), email: read("email"),
          phone: read("phone"), budget: read("budget"), selectedPlan: "Mobile App Development",
          subject: "Mobile app project estimate",
          projectBrief: [
            "Country: " + read("country"), "Application: " + read("application"),
            "Platform: " + read("platform"), read("description"),
          ].join("\n"),
        }),
      })
      if (!response.ok || (await response.json()).success !== true) throw new Error("Submission failed")
    } catch {
      setStatus("error")
      return
    }
    setStatus("success")
    trackEvent("generate_lead")
  }

  if (status === "success") return (
    <p role="status" className="flex items-center gap-3 font-semibold">
      <CheckCircle2 className="shrink-0 text-emerald-600" /> Thank you. We received your app enquiry and will follow up by email.
    </p>
  )

  return (
    <form method="post" onSubmit={submit} aria-label="Mobile app estimate" onChange={() => {
      if (!started.current) {
        started.current = true
        trackAppInteraction("app_form_start", "enquiry")
      }
    }}>
      <fieldset disabled={status === "sending"} className="grid min-w-0 gap-5 text-sm font-medium sm:grid-cols-2">
        {fields.map(([name, label, type, auto]) => (
          <label key={name}>{label}
            <input className={control} name={name} type={type} autoComplete={auto}
              required={name !== "business" && name !== "budget"} maxLength={180} pattern={type === "text" ? ".*\\S.*" : undefined} />
          </label>
        ))}
        <label>Application type
          <select className={control} name="application">
            {["Not sure yet", "Customer app", "Internal business app", "Booking", "Commerce", "Delivery", "Startup MVP", "Other"].map(option => <option key={option}>{option}</option>)}
          </select>
        </label>
        <label>Preferred platform
          <select className={control} name="platform">
            {["Help me choose", "Android", "iOS", "Android and iOS"].map(option => <option key={option}>{option}</option>)}
          </select>
        </label>
        <label className="sm:col-span-2">Project description
          <textarea className={control} name="description" rows={4} required maxLength={5000}
            onChange={event => event.target.setCustomValidity(event.target.value.trim() ? "" : "Describe your project.")}
            placeholder="Who will use the app, and what should they be able to do?" />
        </label>
        {status === "error" && <p className="sm:col-span-2" role="alert">We couldn’t send your enquiry. Please retry or contact us on WhatsApp.</p>}
        <Button className="h-auto whitespace-normal rounded-full bg-red-600 px-6 py-4 text-base text-white hover:bg-red-700 sm:col-span-2" type="submit">
          {status === "sending" ? "Sending…" : "Request My Free Estimate"} <ArrowRight aria-hidden />
        </Button>
      </fieldset>
    </form>
  )
}
