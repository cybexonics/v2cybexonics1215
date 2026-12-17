"use client"

import { useState, type FormEvent } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { trackEvent } from "@/lib/analytics"

export default function IdeaForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "error" | "sent">("idle")

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === "sending") return
    const form = new FormData(event.currentTarget)
    const read = (key: string) => String(form.get(key) || "").trim()
    setStatus("sending")
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: read("name"), email: read("email"), phone: read("phone"),
          selectedPlan: "Custom Software Development",
          subject: "Custom software project discussion",
          projectBrief: read("projectBrief"),
        }),
      })
      if (!response.ok || (await response.json()).success !== true) throw new Error("Enquiry failed")
    } catch {
      setStatus("error")
      return
    }
    setStatus("sent")
    trackEvent("generate_lead")
  }

  if (status === "sent") {
    return <p role="status" className="text-lg font-semibold">Thank you. We’ve received your idea and will follow up by email.</p>
  }

  return (
    <form aria-label="Custom software enquiry" method="post" onSubmit={submit}>
      <fieldset disabled={status === "sending"} className="grid min-w-0 gap-5 text-sm font-medium">
        <legend className="mb-5 text-xl font-semibold">Prefer email?</legend>
        <label>Full name
          <Input name="name" autoComplete="name" required pattern=".*\S.*" className="mt-2 border-gray-400" />
        </label>
        <label>Email address
          <Input name="email" autoComplete="email" type="email" required className="mt-2 border-gray-400" />
        </label>
        <label>Phone or WhatsApp (optional)
          <Input name="phone" autoComplete="tel" type="tel" className="mt-2 border-gray-400" />
        </label>
        <label>Your idea
          <Textarea name="projectBrief" required rows={5} aria-describedby="idea-privacy"
            onChange={e => e.target.setCustomValidity(e.target.value.trim() ? "" : "Please outline your idea.")}
            className="mt-2 border-gray-400" placeholder="Who is it for, and what would you like them to do?" />
        </label>
        {status === "error" && <p role="alert">We couldn’t send your enquiry. Please check your details and try again, or contact us on WhatsApp.</p>}
        <Button type="submit" className="h-auto rounded-full bg-red-600 py-3 text-base text-white hover:bg-red-700">
          {status === "sending" ? "Sending…" : "Send my idea"}
        </Button>
      </fieldset>
    </form>
  )
}
