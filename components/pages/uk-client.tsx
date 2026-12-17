"use client"

import { useSearchParams } from "next/navigation"
import { useEffect, useRef, useState, type FormEvent } from "react"
import { options, services, whatsapp } from "@/lib/uk-services"
import { trackEvent } from "@/lib/analytics"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"

const budgets = ["Budget not decided", "£399–£799", "£800–£1,999", "£2,000–£5,000", "£5,000+"]
const select = "block w-full rounded-md border border-slate-300 bg-white p-3 text-base"

export default function UKClient() {
  const slug = useSearchParams().get("service")
  const preset = services.find(s => s.slug === slug)?.option ?? ""
  const [service, setService] = useState<string>(preset)
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle")
  const busy = useRef(false)
  const heading = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    setService(preset)
    setStatus("idle")
    const focus = () => {
      if (["#quote", "#quote-form"].includes(location.hash)) {
        heading.current?.focus({ preventScroll: true })
        heading.current?.scrollIntoView({ block: "start", behavior: "auto" })
      }
    }
    focus()
    window.addEventListener("hashchange", focus)
    return () => window.removeEventListener("hashchange", focus)
  }, [preset])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy.current) return
    const data = new FormData(event.currentTarget)
    busy.current = true
    setStatus("sending")
    try {
      const response = await fetch("/api/send-quote", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(data)),
      })
      if (!response.ok || !(await response.json()).success) throw new Error()
      setStatus("success")
      trackEvent("generate_lead")
    } catch {
      setStatus("error")
    } finally {
      busy.current = false
    }
  }

  return <section className="rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm sm:p-10">
    <h2 id="quote" ref={heading} tabIndex={-1} className="scroll-mt-32">Request a project quotation</h2>
    {status === "success" ? <div role="status">
      <p>Thank you. We’ve received your enquiry for {service}.</p>
      <Button className="mt-4" onClick={() => setStatus("idle")}>Send another enquiry</Button>
    </div> : <form onSubmit={submit} method="post">
      <fieldset disabled={status === "sending"} className="grid min-w-0 gap-5 font-medium text-slate-900 sm:grid-cols-2 [&_label]:grid [&_label]:min-w-0 [&_label]:gap-2 [&_input]:bg-white [&_input]:text-slate-900">
        <label>Full name<Input name="fullName" autoComplete="name" required /></label>
        <label>Business email<Input name="businessEmail" type="email" autoComplete="email" required /></label>
        <label>Company or project name<Input name="companyName" autoComplete="organization" required /></label>
        <label>Phone (optional)<Input name="phoneNumber" type="tel" autoComplete="tel" /></label>
        <label>Service<select className={select} name="serviceNeeded" required value={service} onChange={e => setService(e.target.value)}>
          <option value="">Choose a service</option>
          {options.map(option => <option key={option}>{option}</option>)}
        </select></label>
        <label>Budget<select className={select} name="projectBudget">
          {budgets.map(option => <option key={option}>{option}</option>)}
        </select></label>
        <label className="sm:col-span-2">{service === "SEO Services" ? "Which service would you like more enquiries for? Include a public URL if useful." : "Who will use it, and what should they be able to do?"}
          <Textarea className="min-h-32 bg-white text-slate-900" name="projectDescription" required />
        </label>
        <p className="sm:col-span-2 text-sm">Please leave out confidential details. Read our <a href="/privacy-policy">privacy policy</a>.</p>
        <Button type="submit" className="h-auto whitespace-normal rounded-full bg-red-700 p-4 text-white hover:bg-red-800">{status === "sending" ? "Sending…" : "Request quotation"}</Button>
        <a target="_blank" rel="noopener noreferrer" className="self-center text-base" href={whatsapp(service || "a project")}>Chat on WhatsApp</a>
      </fieldset>
      {status === "error" && <p role="alert">We couldn’t confirm delivery. Check your details and try again, or contact us on WhatsApp.</p>}
    </form>}
  </section>
}
