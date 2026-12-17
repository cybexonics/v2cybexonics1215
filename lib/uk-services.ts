export const services = [
  { slug: "app-development", label: "Mobile apps", option: "Mobile App", hint: "Decide what belongs on a phone and what can stay on the web." },
  { slug: "bespoke-software-development", label: "Bespoke software", option: "Bespoke Software", hint: "Plan a product that connects people with different roles." },
  { slug: "seo-services", label: "SEO", option: "SEO Services", hint: "Find out where potential customers lose sight of your business in search." },
  { slug: "web-development", label: "Web development", option: "Website Development", hint: "Plan a website that helps visitors choose a service and get in touch." },
] as const

export const options: string[] = [...services.map(s => s.option), "SaaS Platform", "AI/ML Solution", "UI/UX Design", "Other"]

export function whatsapp(topic: string) {
  return "https://wa.me/919604902393?text=" + encodeURIComponent("Hello Cybexonics, could we discuss " + topic + " for a UK business?")
}
