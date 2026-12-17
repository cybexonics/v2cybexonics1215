import { studies, worldbox } from "@/content/case-studies"
import { services } from "@/lib/uk-services"
import { spaProject } from "@/content/spa-project"

export type WhatsAppPosition = "hero" | "mid" | "sticky" | "final"

type AnalyticsEvent =
  | "google_reviews_clicked" | "google_write_review_clicked" | "testimonial_expanded"
  | "page_view" | "app_service_view" | "portfolio_view"
  | "whatsapp_clicked" | "phone_clicked" | "email_clicked" | "get_quote_clicked"
  | "case_study_click" | "case_study_service_click" | "case_study_enquiry_click"
  | "uk_service_case_study_click"
  | "generate_lead" | "demo_started"
  | "calculator_started" | "calculator_completed" | "meeting_booked"

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    plausible?: (eventName: string, options?: { props?: Record<string, string> }) => void
    va?: (event: string, data?: Record<string, string>) => void
  }
}

const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
const preference = "cybexonics.analytics"
const disableKey = `ga-disable-${id}` as const
let initialized = false
let lastPath = ""
let context = {}

export function available() {
  return process.env.NODE_ENV === "production" && /^G-[A-Z0-9]{10}$/.test(id || "") &&
    typeof window !== "undefined" && ["www.cybexonics.com", "cybexonics.com"].includes(location.hostname)
}

export function consent() {
  if (!available() || navigator.doNotTrack === "1" ||
      (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl) return "blocked"
  try { return localStorage.getItem(preference) } catch { return "blocked" }
}

export function chooseAnalytics(allow: boolean) {
  try { localStorage.setItem(preference, allow ? "yes" : "no") } catch { return }
  window.dispatchEvent(new Event("analytics-choice"))
}

export function trackEvent(name: AnalyticsEvent, reviewId?: `review-${number}`) {
  if (initialized && consent() === "yes") {
    window.gtag?.("event", name, reviewId ? { ...context, review_id: reviewId } : context)
  }
}

// Never send query strings, fragments, dynamic slugs, document titles or form fields.
const pages = new Set(["/case-studies", ...studies.map(s => s.href), ...services.map(s => "/uk/" + s.slug), "/custom-software-development", "/app-development", spaProject.href, "/", "/about", "/blog", "/careers", "/contact", "/india", "/uk",
  "/pricing", "/services", "/portfolio", "/privacy-policy", "/app-development-company-baramati",
  "/seo-services-baramati", "/website-development-company-baramati", "/website-for-small-business-baramati"])

export function syncAnalytics(path: string) {
  if (!available()) return
  const enabled = consent() === "yes"
  Reflect.set(window, disableKey, !enabled)
  if (!enabled) {
    if (initialized && lastPath) window.gtag?.("consent", "update", { analytics_storage: "denied" })
    lastPath = ""
    return
  }
  if (lastPath === path) return
  const page = pages.has(path) ? path : path.startsWith("/blog/") ? "/blog/article" : "/other"
  context = { page_location: location.origin + page, page_title: page, page_referrer: "" }
  if (!initialized) {
    // Leave any independently installed Google tag alone.
    if (window.gtag || document.querySelector('script[src*="googletagmanager.com"]')) return
    window.dataLayer ||= []
    window.gtag = function () { window.dataLayer!.push(arguments) }
    window.gtag("consent", "default", {
      analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied",
    })
    // Suppress automatic views during tag startup, before destination config runs.
    window.gtag("set", { send_page_view: false })
    window.gtag("js", new Date())
    window.gtag("config", id, {
      ...context, send_page_view: false, allow_google_signals: false,
      allow_ad_personalization_signals: false, allow_enhanced_conversions: false,
    })
    const script = document.createElement("script")
    script.async = true
    script.setAttribute("fetchpriority", "low")
    script.referrerPolicy = "no-referrer"
    script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`
    document.head.appendChild(script)
    initialized = true
  } else if (!lastPath) {
    window.gtag?.("consent", "update", { analytics_storage: "granted" })
  }
  lastPath = path
  trackEvent("page_view")
  if (page === "/portfolio") trackEvent("portfolio_view")
  if (page === "/app-development-company-baramati") trackEvent("app_service_view")
}

export function trackWhatsAppClick(page: string, position: WhatsAppPosition) {
  // Google clicks are handled once by delegation, including links outside these components.
  if (consent() !== "yes") return
  window.plausible?.("whatsapp_cta_click", { props: { page, position } })
  window.va?.("event", { name: "whatsapp_cta_click", page, position })
}

export function trackAppInteraction(
  event: "app_quote_click" | "app_whatsapp_click" | "app_case_study_click" | "app_demo_click" | "app_form_start",
  placement: "hero" | "comparison" | "project" | "pricing" | "enquiry",
) {
  if (initialized && consent() === "yes") {
    window.gtag?.("event", event, { ...context, placement, service_category: "mobile_app_development" })
  }
}

// Only fixed event names and placements may enter the analytics payload.
const softwareClicks = new Map([
  ["hero", "software_discuss_click"],
  ["concepts", "software_discuss_click"],
  ["quote", "software_discuss_click"],
  ["discussion", "software_whatsapp_click"],
  ["wellness", "software_case_study_click"],
  ["shipping", "software_case_study_click"],
  ["wellness_demo", "software_demo_click"],
])

export function trackLink(event: MouseEvent) {
  const link = event.target instanceof Element && event.target.closest("a")
  if (!(link instanceof HTMLAnchorElement)) return
  if (services.some(s => location.pathname === "/uk/" + s.slug) &&
      studies.some(s => s.href === link.pathname)) {
    trackEvent("uk_service_case_study_click")
    return
  }
  if (link.dataset.study === "service") return trackEvent("case_study_service_click")
  if (link.dataset.study === "enquiry" || (location.pathname === worldbox &&
      (link.pathname === "/contact" || link.hash === "#quote"))) return trackEvent("case_study_enquiry_click")
  if (link.dataset.study === "project" || link.dataset.study === "collection") return trackEvent("case_study_click")
  const software = link.dataset.softwarePlacement
  const softwareEvent = software && softwareClicks.get(software)
  if (softwareEvent) {
    if (initialized && consent() === "yes") {
      window.gtag?.("event", softwareEvent, {
        ...context, placement: software, service_category: "custom_software_development",
      })
    }
    return
  }
  const app = link.dataset.appPlacement
  if (app === "hero" || app === "comparison" || app === "pricing") {
    trackAppInteraction("app_quote_click", app)
    return
  }
  if (app === "project") {
    trackAppInteraction(link.pathname === spaProject.href ? "app_case_study_click" : "app_demo_click", app)
    return
  }
  if (app === "enquiry") {
    trackAppInteraction("app_whatsapp_click", app)
    return
  }
  const placement = link.dataset.spaPlacement
  if (placement === "hero" || placement === "demo" || placement === "closing") {
    const event = link.href === spaProject.demo ? "spa_demo_click"
      : link.href === spaProject.whatsapp ? "spa_whatsapp_click"
      : link.pathname === spaProject.contact ? "spa_project_enquiry_click" : null
    if (event) {
      if (initialized && consent() === "yes") {
        window.gtag?.("event", event, { ...context, placement, case_study_slug: spaProject.slug })
      }
      return
    }
  }
  if (link.protocol === "tel:") trackEvent("phone_clicked")
  if (link.protocol === "mailto:") trackEvent("email_clicked")
  if (["wa.me", "api.whatsapp.com", "web.whatsapp.com"].includes(link.hostname) ||
      link.protocol === "whatsapp:") trackEvent("whatsapp_clicked")
  if (link.hostname === "cybexonics-spa-os-demo.vercel.app") trackEvent("demo_started")
  if (link.hash === "#quote" || link.hasAttribute("data-quote") ||
      (link.pathname === "/contact" && new URLSearchParams(link.search).has("package"))) trackEvent("get_quote_clicked")
}
