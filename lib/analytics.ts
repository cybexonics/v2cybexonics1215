export type WhatsAppPosition = "hero" | "mid" | "sticky" | "final"

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>
    gtag?: (...args: unknown[]) => void
    plausible?: (eventName: string, options?: { props?: Record<string, string> }) => void
    va?: (event: string, data?: Record<string, string>) => void
  }
}

export function trackWhatsAppClick(page: string, position: WhatsAppPosition) {
  if (typeof window === "undefined") return

  const payload = {
    page,
    position,
  }

  if (typeof window.gtag === "function") {
    window.gtag("event", "whatsapp_cta_click", payload)
  }

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({
      event: "whatsapp_cta_click",
      ...payload,
    })
  }

  if (typeof window.plausible === "function") {
    window.plausible("whatsapp_cta_click", { props: payload })
  }

  if (typeof window.va === "function") {
    window.va("event", { name: "whatsapp_cta_click", ...payload })
  }
}
