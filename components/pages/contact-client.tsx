"use client"

import { trackEvent } from "@/lib/analytics"

import type React from "react"
import { Suspense, useCallback, useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle,
  MessageCircle,
} from "lucide-react"
import SchemaMarkup from "@/components/SchemaMarkup"
import {
  ALL_PACKAGE_LABELS,
  getPricingWhatsAppUrl,
} from "@/content/pricing"

function ContactQuerySync({
  onPrefill,
}: {
  onPrefill: (pkg: string, brief: string) => void
}) {
  const searchParams = useSearchParams()

  useEffect(() => {
    const pkg = searchParams.get("package") || ""
    const brief = searchParams.get("brief") || ""
    if (pkg || brief) {
      onPrefill(pkg, brief)
    }
  }, [searchParams, onPrefill])

  return null
}

export default function ContactClient() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    selectedPlan: "",
    subject: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")

  const handlePrefill = useCallback((pkg: string, brief: string) => {
    setFormData((prev) => ({
      ...prev,
      selectedPlan: pkg || prev.selectedPlan,
      subject: pkg && !prev.subject ? `Enquiry: ${pkg}` : prev.subject,
      message: brief && !prev.message ? brief : prev.message,
    }))
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus("idle")

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          form_type: "contact",
        }),
      })

      const result = await res.json()

      if (res.ok && result.success) {
        trackEvent("generate_lead")
        setSubmitStatus("success")
        setFormData({
          name: "",
          email: "",
          phone: "",
          selectedPlan: "",
          subject: "",
          message: "",
        })
      } else {
        console.error("API Error:", result)
        setSubmitStatus("error")
      }
    } catch (error) {
      console.error("Fetch Error:", error)
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const whatsappHref = formData.selectedPlan
    ? getPricingWhatsAppUrl(formData.selectedPlan, formData.message || undefined)
    : "https://wa.me/919604902393"

  const isKnownPackage = (ALL_PACKAGE_LABELS as readonly string[]).includes(
    formData.selectedPlan
  )

  return (
    <div className="min-h-screen bg-white dark:bg-[#0B0B0C] transition-colors duration-300">
      <Suspense fallback={null}>
        <ContactQuerySync onPrefill={handlePrefill} />
      </Suspense>

      <SchemaMarkup
        schema={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://www.cybexonics.com" },
              { "@type": "ListItem", position: 2, name: "Contact", item: "https://www.cybexonics.com/contact" },
            ],
          },
        ]}
      />
      <Navigation />
      <main id="main" tabIndex={-1}>

      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4 bg-gradient-to-br from-gray-50 to-white dark:from-[#0B0B0C] dark:to-[#0B0B0C]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-gray-900 dark:text-white">
              Get In{" "}
              <span className="bg-gradient-to-r from-red-500 to-red-600 bg-clip-text text-transparent">Touch</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-neutral-400 max-w-2xl mx-auto leading-relaxed">
              Ready to transform your business with innovative technology solutions? Let&apos;s discuss your project and
              bring your ideas to life.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-4 overflow-x-clip">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="border-0 shadow-xl dark:bg-[#141417] dark:ring-1 dark:ring-white/10">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-semibold mb-6 flex items-center text-gray-900 dark:text-white">
                    <Send className="h-6 w-6 text-red-500 mr-3" />
                    Send us a message
                  </h3>

                  {formData.selectedPlan && (
                    <div className="mb-6 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-500/30 px-4 py-3 text-sm text-gray-900 dark:text-neutral-100">
                      <span className="text-xs font-semibold uppercase tracking-wider text-red-600 dark:text-red-400 block mb-0.5">
                        Selected Package
                      </span>
                      <span className="font-semibold">{formData.selectedPlan}</span>
                    </div>
                  )}

                  {submitStatus === "success" && (
                    <div className="mb-6 p-4 bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-500/30 rounded-lg flex items-center">
                      <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400 mr-3 shrink-0" />
                      <p className="text-green-800 dark:text-green-200">
                        Message sent successfully! We&apos;ll get back to you soon.
                      </p>
                    </div>
                  )}

                  {submitStatus === "error" && (
                    <div className="mb-6 p-4 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-500/30 rounded-lg">
                      <p className="text-red-800 dark:text-red-200">
                        There was an error sending your message. Please try again or reach us directly on WhatsApp.
                      </p>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="contact-plan" className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-2">
                        Interested Package / Service
                      </label>
                      <select id="contact-plan"
                        value={formData.selectedPlan}
                        onChange={(e) => {
                          const nextPlan = e.target.value
                          handleChange("selectedPlan", nextPlan)
                          if (nextPlan && (!formData.subject || formData.subject.startsWith("Enquiry:"))) {
                            handleChange("subject", `Enquiry: ${nextPlan}`)
                          }
                        }}
                        disabled={isSubmitting}
                        className="flex h-10 w-full rounded-md border border-gray-200 dark:border-white/15 bg-white dark:bg-[#1C1C21] px-3 py-2 text-sm text-gray-900 dark:text-white focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/30"
                      >
                        <option value="">General Enquiry / Not Sure Yet</option>
                        {ALL_PACKAGE_LABELS.map((pkg) => (
                          <option key={pkg} value={pkg}>
                            {pkg}
                          </option>
                        ))}
                        {formData.selectedPlan && !isKnownPackage && (
                          <option value={formData.selectedPlan}>{formData.selectedPlan}</option>
                        )}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="contact-name" className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-2">
                        Full Name *
                      </label>
                      <Input id="contact-name"
                        required
                        value={formData.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                        className="border-gray-200 dark:border-white/15 dark:bg-[#1C1C21] focus:border-red-500 focus:ring-red-500"
                        placeholder="Your full name"
                        disabled={isSubmitting}
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="contact-email" className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-2">
                          Email *
                        </label>
                        <Input id="contact-email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => handleChange("email", e.target.value)}
                          className="border-gray-200 dark:border-white/15 dark:bg-[#1C1C21] focus:border-red-500 focus:ring-red-500"
                          placeholder="Email address"
                          disabled={isSubmitting}
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-phone" className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-2">
                          Phone Number
                        </label>
                        <Input id="contact-phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => handleChange("phone", e.target.value)}
                          className="border-gray-200 dark:border-white/15 dark:bg-[#1C1C21] focus:border-red-500 focus:ring-red-500"
                          placeholder="+91 9876543210"
                          disabled={isSubmitting}
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="contact-subject" className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-2">
                        Subject *
                      </label>
                      <Input id="contact-subject"
                        required
                        value={formData.subject}
                        onChange={(e) => handleChange("subject", e.target.value)}
                        className="border-gray-200 dark:border-white/15 dark:bg-[#1C1C21] focus:border-red-500 focus:ring-red-500"
                        placeholder="What's this about?"
                        disabled={isSubmitting}
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-message" className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-2">
                        Message *
                      </label>
                      <Textarea id="contact-message"
                        required
                        value={formData.message}
                        onChange={(e) => handleChange("message", e.target.value)}
                        rows={5}
                        className="border-gray-200 dark:border-white/15 dark:bg-[#1C1C21] focus:border-red-500 focus:ring-red-500"
                        placeholder="Tell us about your project or inquiry..."
                        disabled={isSubmitting}
                      />
                    </div>
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="min-h-11 w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send className="ml-2 h-5 w-5" />
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h3 className="text-2xl font-semibold mb-8 text-gray-900 dark:text-white">
                  Contact Information
                </h3>

                <div className="space-y-6">
                  <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 dark:bg-[#141417] dark:ring-1 dark:ring-white/10">
                    <CardContent className="p-6">
                      <div className="flex items-start">
                        <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center mr-4 shrink-0">
                          <MapPin className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-lg mb-2 text-gray-900 dark:text-white">
                            Office Address
                          </h4>
                          <p className="text-gray-600 dark:text-neutral-400">
                            Office No. 4, 1st Floor, The Vidya Tower,
                            <br />
                            Pencil Chowk, Baramati
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 dark:bg-[#141417] dark:ring-1 dark:ring-white/10">
                    <CardContent className="p-6">
                      <div className="flex items-center">
                        <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center mr-4 shrink-0">
                          <Phone className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-lg mb-2 text-gray-900 dark:text-white">
                            Phone
                          </h4>
                          <p className="text-gray-600 dark:text-neutral-400">+91 9604902393</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 dark:bg-[#141417] dark:ring-1 dark:ring-white/10">
                    <CardContent className="p-6">
                      <div className="flex items-center">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mr-4 shrink-0">
                          <Mail className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-lg mb-2 text-gray-900 dark:text-white">
                            Email
                          </h4>
                          <p className="text-gray-600 dark:text-neutral-400 [overflow-wrap:anywhere]">
                            cybexonicsitconsultants@gmail.com
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 dark:bg-[#141417] dark:ring-1 dark:ring-white/10">
                    <CardContent className="p-6">
                      <div className="flex items-center">
                        <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mr-4 shrink-0">
                          <Clock className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-lg mb-2 text-gray-900 dark:text-white">
                            Business Hours
                          </h4>
                          <p className="text-gray-600 dark:text-neutral-400">
                            Monday - Friday: 9:00 AM - 6:00 PM
                            <br />
                            Saturday: 10:00 AM - 4:00 PM
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Quick Actions */}
              <div>
                <h4 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
                  Quick Actions
                </h4>
                <div className="space-y-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-full font-medium shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <MessageCircle className="h-5 w-5" />
                    <span>
                      {formData.selectedPlan
                        ? "WhatsApp Us About This Package"
                        : "WhatsApp Us"}
                    </span>
                  </a>
                  <a
                    href="tel:+919604902393"
                    className="w-full inline-flex items-center justify-center gap-2 border border-red-500 text-red-500 hover:bg-red-500 hover:text-white py-3 px-6 rounded-full font-medium transition-all duration-300 bg-transparent"
                  >
                    <Phone className="h-5 w-5" />
                    <span>Call Now</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      </main>
      <Footer />
    </div>
  )
}
