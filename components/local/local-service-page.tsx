import StudyLinks from "@/components/study-links"
import Link from "next/link"
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Briefcase,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Code2,
  FileText,
  Globe,
  GraduationCap,
  LayoutTemplate,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  RefreshCw,
  Rocket,
  Search,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Sprout,
  Star,
  TrendingUp,
  Users,
  Utensils,
  Zap,
  type LucideIcon,
} from "lucide-react"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import ScrollReveal from "@/components/local/scroll-reveal"
import WhatsAppCta from "@/components/local/whatsapp-cta"
import StickyWhatsAppBar from "@/components/local/sticky-whatsapp-bar"
import FaqAccordion from "@/components/local/faq-accordion"
import type {
  LocalPageContent,
  LocalSectionVariant,
  SectionIconName,
} from "@/content/local/baramati/types"

const SITE = "https://www.cybexonics.com"

const ICON_MAP: Record<SectionIconName, LucideIcon> = {
  globe: Globe,
  "shopping-bag": ShoppingBag,
  briefcase: Briefcase,
  layout: LayoutTemplate,
  "refresh-cw": RefreshCw,
  code: Code2,
  "map-pin": MapPin,
  search: Search,
  zap: Zap,
  "message-circle": MessageCircle,
  "file-text": FileText,
  smartphone: Smartphone,
  utensils: Utensils,
  "graduation-cap": GraduationCap,
  sprout: Sprout,
  users: Users,
  rocket: Rocket,
  "trending-up": TrendingUp,
  "bar-chart": BarChart3,
  star: Star,
  sparkles: Sparkles,
  "shield-check": ShieldCheck,
  clock: Clock,
  "check-circle": CheckCircle2,
}

function renderSection(
  section: LocalSectionVariant,
  content: LocalPageContent,
  isGrey: boolean
) {
  const bgClass = isGrey
    ? "bg-[var(--section-grey)]"
    : "bg-[var(--section-white)]"

  switch (section.type) {
    case "icon-grid": {
      const gridCols =
        section.columns === 2
          ? "grid-cols-1 md:grid-cols-2"
          : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
      return (
        <section
          key={section.id}
          aria-labelledby={`${section.id}-heading`}
          className={`relative py-16 md:py-24 px-4 sm:px-6 lg:px-8 ${bgClass} transition-colors duration-300`}
        >
          <div className="max-w-6xl mx-auto">
            <ScrollReveal>
              <div className="max-w-2xl mb-12">
                {section.eyebrow && (
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-600 mb-3">
                    {section.eyebrow}
                  </p>
                )}
                <h2
                  id={`${section.id}-heading`}
                  className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1D1D1F] dark:text-white"
                >
                  {section.heading}
                </h2>
                {section.subheading && (
                  <p className="mt-3 text-base sm:text-lg text-[#6E6E73] dark:text-[#A1A1A6]">
                    {section.subheading}
                  </p>
                )}
              </div>
            </ScrollReveal>

            <div className={`grid ${gridCols} gap-5 md:gap-6`}>
              {section.items.map((item, idx) => {
                const Icon = ICON_MAP[item.icon]
                return (
                  <ScrollReveal key={item.title} delayMs={(idx % 3) * 70}>
                    <article className="h-full rounded-[28px] md:rounded-[32px] bg-[#FFFFFF] dark:bg-[#1D1D1F] p-7 sm:p-8 ring-1 ring-black/5 dark:ring-white/10 shadow-[0_2px_20px_rgba(0,0,0,0.06)] transition-[transform,box-shadow] duration-300 md:hover:-translate-y-1 md:hover:shadow-[0_12px_32px_rgba(0,0,0,0.09)]">
                      <div className="w-12 h-12 rounded-2xl bg-red-50 dark:bg-red-950/50 text-red-600 dark:text-red-400 flex items-center justify-center mb-5">
                        <Icon className="w-6 h-6" strokeWidth={1.75} aria-hidden="true" />
                      </div>
                      <h3 className="text-xl font-semibold tracking-tight text-[#1D1D1F] dark:text-white mb-2.5">
                        {item.title}
                      </h3>
                      <p className="text-[15px] leading-relaxed text-[#6E6E73] dark:text-[#A1A1A6]">
                        {item.description}
                      </p>
                    </article>
                  </ScrollReveal>
                )
              })}
            </div>
          </div>
        </section>
      )
    }

    case "bento-reasons": {
      return (
        <section
          key={section.id}
          aria-labelledby={`${section.id}-heading`}
          className={`relative py-16 md:py-24 px-4 sm:px-6 lg:px-8 ${bgClass} transition-colors duration-300`}
        >
          <div className="max-w-6xl mx-auto">
            <ScrollReveal>
              <div className="max-w-2xl mb-12">
                {section.eyebrow && (
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-600 mb-3">
                    {section.eyebrow}
                  </p>
                )}
                <h2
                  id={`${section.id}-heading`}
                  className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1D1D1F] dark:text-white"
                >
                  {section.heading}
                </h2>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
              {section.items.map((item, idx) => {
                const Icon = ICON_MAP[item.icon]
                const isWide = idx === 0 || idx === 1
                const isDarkTile = idx === 2
                return (
                  <ScrollReveal
                    key={item.title}
                    delayMs={idx * 65}
                    className={isWide ? "md:col-span-3" : "md:col-span-2"}
                  >
                    <article
                      className={`h-full rounded-[28px] md:rounded-[32px] p-7 sm:p-8 transition-[transform,box-shadow] duration-300 md:hover:-translate-y-1 ${
                        isDarkTile
                          ? "bg-[#1D1D1F] text-white ring-1 ring-white/10 shadow-[0_4px_24px_rgba(0,0,0,0.22)]"
                          : "bg-[#FFFFFF] dark:bg-[#1D1D1F] text-[#1D1D1F] dark:text-white ring-1 ring-black/5 dark:ring-white/10 shadow-[0_2px_20px_rgba(0,0,0,0.06)] md:hover:shadow-[0_12px_32px_rgba(0,0,0,0.09)]"
                      }`}
                    >
                      <div
                        className={`w-11 h-11 rounded-2xl flex items-center justify-center mb-5 ${
                          isDarkTile
                            ? "bg-red-600 text-white"
                            : "bg-red-50 dark:bg-red-950/50 text-red-600 dark:text-red-400"
                        }`}
                      >
                        <Icon className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
                      </div>
                      <h3 className="text-xl font-semibold tracking-tight mb-2.5">
                        {item.title}
                      </h3>
                      <p
                        className={`text-[15px] leading-relaxed ${
                          isDarkTile
                            ? "text-neutral-300"
                            : "text-[#6E6E73] dark:text-[#A1A1A6]"
                        }`}
                      >
                        {item.description}
                      </p>
                    </article>
                  </ScrollReveal>
                )
              })}
            </div>
          </div>
        </section>
      )
    }

    case "editorial-spotlight": {
      return (
        <section
          key={section.id}
          aria-labelledby={`${section.id}-heading`}
          className={`relative py-16 md:py-24 px-4 sm:px-6 lg:px-8 ${bgClass} transition-colors duration-300`}
        >
          <div className="max-w-6xl mx-auto">
            <ScrollReveal>
              <div className="rounded-[28px] md:rounded-[32px] bg-[#1D1D1F] text-white p-8 sm:p-12 lg:p-14 ring-1 ring-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.18)] grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] gap-10 items-center">
                <div>
                  {section.eyebrow && (
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-400 mb-3">
                      {section.eyebrow}
                    </p>
                  )}
                  <h2
                    id={`${section.id}-heading`}
                    className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight mb-5"
                  >
                    {section.heading}
                  </h2>
                  <p className="text-base sm:text-lg leading-relaxed text-neutral-300 mb-7">
                    {section.body}
                  </p>
                  <WhatsAppCta
                    page={content.slug}
                    position="mid"
                    label={section.ctaLabel}
                    prefill={content.hero.whatsappPrefill}
                    variant="primary"
                  />
                </div>

                <div className="rounded-3xl bg-white/5 border border-white/10 p-6 sm:p-7 space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-400">
                    What this means for your business
                  </p>
                  <ul className="space-y-3.5">
                    {section.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm sm:text-base text-neutral-100"
                      >
                        <CheckCircle2
                          className="w-5 h-5 text-red-400 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>
      )
    }

    case "comparison-two-col": {
      return (
        <section
          key={section.id}
          aria-labelledby={`${section.id}-heading`}
          className={`relative py-16 md:py-24 px-4 sm:px-6 lg:px-8 ${bgClass} transition-colors duration-300`}
        >
          <div className="max-w-6xl mx-auto">
            <ScrollReveal>
              <div className="max-w-2xl mb-12">
                {section.eyebrow && (
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-600 mb-3">
                    {section.eyebrow}
                  </p>
                )}
                <h2
                  id={`${section.id}-heading`}
                  className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1D1D1F] dark:text-white"
                >
                  {section.heading}
                </h2>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {section.columns.map((col, idx) => (
                <ScrollReveal key={col.title} delayMs={idx * 80}>
                  <article
                    className={`h-full rounded-[28px] md:rounded-[32px] p-8 sm:p-10 transition-[transform,box-shadow] duration-300 md:hover:-translate-y-1 ${
                      idx === 1
                        ? "bg-[#1D1D1F] text-white ring-1 ring-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.2)]"
                        : "bg-[#FFFFFF] dark:bg-[#1D1D1F] text-[#1D1D1F] dark:text-white ring-1 ring-black/5 dark:ring-white/10 shadow-[0_2px_20px_rgba(0,0,0,0.06)]"
                    }`}
                  >
                    {col.badge && (
                      <span
                        className={`inline-block text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full mb-4 ${
                          idx === 1
                            ? "bg-red-600 text-white"
                            : "bg-red-50 text-red-600 dark:bg-red-950/50 dark:text-red-400"
                        }`}
                      >
                        {col.badge}
                      </span>
                    )}
                    <h3 className="text-2xl font-bold tracking-tight mb-3">
                      {col.title}
                    </h3>
                    <p
                      className={`text-base leading-relaxed mb-6 ${
                        idx === 1
                          ? "text-neutral-300"
                          : "text-[#6E6E73] dark:text-[#A1A1A6]"
                      }`}
                    >
                      {col.description}
                    </p>
                    <ul className="space-y-3">
                      {col.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 text-sm sm:text-base"
                        >
                          <Check
                            className={`w-5 h-5 shrink-0 mt-0.5 ${
                              idx === 1 ? "text-red-400" : "text-red-600"
                            }`}
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal delayMs={120}>
              <p className="mt-6 text-sm sm:text-base text-[#6E6E73] dark:text-[#A1A1A6]">
                {section.note}
              </p>
            </ScrollReveal>
          </div>
        </section>
      )
    }

    case "numbered-checklist": {
      return (
        <section
          key={section.id}
          aria-labelledby={`${section.id}-heading`}
          className={`relative py-16 md:py-24 px-4 sm:px-6 lg:px-8 ${bgClass} transition-colors duration-300`}
        >
          <div className="max-w-6xl mx-auto">
            <ScrollReveal>
              <div className="max-w-2xl mb-12">
                {section.eyebrow && (
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-600 mb-3">
                    {section.eyebrow}
                  </p>
                )}
                <h2
                  id={`${section.id}-heading`}
                  className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1D1D1F] dark:text-white"
                >
                  {section.heading}
                </h2>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
              {section.items.map((item, idx) => (
                <ScrollReveal key={item} delayMs={(idx % 3) * 60}>
                  <div className="h-full rounded-2xl bg-[#FFFFFF] dark:bg-[#1D1D1F] p-6 ring-1 ring-black/5 dark:ring-white/10 shadow-[0_2px_16px_rgba(0,0,0,0.05)] flex items-start gap-4 transition-[transform,box-shadow] duration-200 md:hover:-translate-y-0.5">
                    <span className="w-8 h-8 rounded-xl bg-red-600 text-white text-sm font-bold flex items-center justify-center shrink-0 tabular-nums">
                      {idx + 1}
                    </span>
                    <p className="text-[15px] sm:text-base font-medium text-[#1D1D1F] dark:text-white leading-snug pt-0.5">
                      {item}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )
    }

    case "visual-flow-3": {
      return (
        <section
          key={section.id}
          aria-labelledby={`${section.id}-heading`}
          className={`relative py-16 md:py-24 px-4 sm:px-6 lg:px-8 ${bgClass} transition-colors duration-300`}
        >
          <div className="max-w-6xl mx-auto">
            <ScrollReveal>
              <div className="max-w-2xl mb-12">
                {section.eyebrow && (
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-600 mb-3">
                    {section.eyebrow}
                  </p>
                )}
                <h2
                  id={`${section.id}-heading`}
                  className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1D1D1F] dark:text-white"
                >
                  {section.heading}
                </h2>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {section.steps.map((step, idx) => (
                <ScrollReveal key={step.title} delayMs={idx * 80}>
                  <article className="h-full rounded-[28px] md:rounded-[32px] bg-[#FFFFFF] dark:bg-[#1D1D1F] p-8 ring-1 ring-black/5 dark:ring-white/10 shadow-[0_2px_20px_rgba(0,0,0,0.06)] transition-[transform,box-shadow] duration-300 md:hover:-translate-y-1">
                    <span className="inline-block text-xs font-bold tracking-widest text-red-600 bg-red-50 dark:bg-red-950/50 dark:text-red-400 px-3 py-1 rounded-full mb-5">
                      STEP {step.step}
                    </span>
                    <h3 className="text-xl font-semibold tracking-tight text-[#1D1D1F] dark:text-white mb-3">
                      {step.title}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-[#6E6E73] dark:text-[#A1A1A6]">
                      {step.description}
                    </p>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )
    }

    case "deliverables-checklist": {
      return (
        <section
          key={section.id}
          aria-labelledby={`${section.id}-heading`}
          className={`relative py-16 md:py-24 px-4 sm:px-6 lg:px-8 ${bgClass} transition-colors duration-300`}
        >
          <div className="max-w-6xl mx-auto">
            <ScrollReveal>
              <div className="rounded-[28px] md:rounded-[32px] bg-[#FFFFFF] dark:bg-[#1D1D1F] p-8 sm:p-12 ring-1 ring-black/5 dark:ring-white/10 shadow-[0_2px_20px_rgba(0,0,0,0.06)]">
                {section.eyebrow && (
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-600 mb-3">
                    {section.eyebrow}
                  </p>
                )}
                <h2
                  id={`${section.id}-heading`}
                  className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1D1D1F] dark:text-white mb-8"
                >
                  {section.heading}
                </h2>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {section.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#F5F5F7] dark:bg-white/5"
                    >
                      <CheckCircle2
                        className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="text-[15px] sm:text-base text-[#1D1D1F] dark:text-white font-medium">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </section>
      )
    }

    case "timeline-milestones": {
      return (
        <section
          key={section.id}
          aria-labelledby={`${section.id}-heading`}
          className={`relative py-16 md:py-24 px-4 sm:px-6 lg:px-8 ${bgClass} transition-colors duration-300`}
        >
          <div className="max-w-6xl mx-auto">
            <ScrollReveal>
              <div className="max-w-2xl mb-12">
                {section.eyebrow && (
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-600 mb-3">
                    {section.eyebrow}
                  </p>
                )}
                <h2
                  id={`${section.id}-heading`}
                  className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1D1D1F] dark:text-white"
                >
                  {section.heading}
                </h2>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {section.milestones.map((item, idx) => (
                <ScrollReveal key={item.period} delayMs={idx * 70}>
                  <article className="h-full rounded-[28px] bg-[#FFFFFF] dark:bg-[#1D1D1F] p-7 ring-1 ring-black/5 dark:ring-white/10 shadow-[0_2px_20px_rgba(0,0,0,0.06)] flex flex-col justify-between transition-[transform,box-shadow] duration-300 md:hover:-translate-y-1">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="w-9 h-9 rounded-full bg-red-600 text-white text-sm font-bold flex items-center justify-center tabular-nums">
                          {idx + 1}
                        </span>
                        <Clock className="w-4 h-4 text-[#6E6E73]" aria-hidden="true" />
                      </div>
                      <h3 className="text-lg font-bold text-[#1D1D1F] dark:text-white mb-2">
                        {item.period}
                      </h3>
                      <p className="text-[15px] leading-relaxed text-[#6E6E73] dark:text-[#A1A1A6]">
                        {item.description}
                      </p>
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal delayMs={120}>
              <p className="mt-6 text-sm sm:text-base text-[#6E6E73] dark:text-[#A1A1A6]">
                {section.note}
              </p>
            </ScrollReveal>
          </div>
        </section>
      )
    }

    case "three-pillar-cards": {
      return (
        <section
          key={section.id}
          aria-labelledby={`${section.id}-heading`}
          className={`relative py-16 md:py-24 px-4 sm:px-6 lg:px-8 ${bgClass} transition-colors duration-300`}
        >
          <div className="max-w-6xl mx-auto">
            <ScrollReveal>
              <div className="max-w-2xl mb-12">
                {section.eyebrow && (
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-600 mb-3">
                    {section.eyebrow}
                  </p>
                )}
                <h2
                  id={`${section.id}-heading`}
                  className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1D1D1F] dark:text-white"
                >
                  {section.heading}
                </h2>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {section.items.map((item, idx) => {
                const Icon = ICON_MAP[item.icon]
                return (
                  <ScrollReveal key={item.title} delayMs={idx * 75}>
                    <article className="h-full rounded-[28px] md:rounded-[32px] bg-[#FFFFFF] dark:bg-[#1D1D1F] p-8 ring-1 ring-black/5 dark:ring-white/10 shadow-[0_2px_20px_rgba(0,0,0,0.06)] transition-[transform,box-shadow] duration-300 md:hover:-translate-y-1">
                      <div className="w-12 h-12 rounded-2xl bg-red-50 dark:bg-red-950/50 text-red-600 dark:text-red-400 flex items-center justify-center mb-5">
                        <Icon className="w-6 h-6" strokeWidth={1.75} aria-hidden="true" />
                      </div>
                      <h3 className="text-xl font-semibold tracking-tight text-[#1D1D1F] dark:text-white mb-2.5">
                        {item.title}
                      </h3>
                      <p className="text-[15px] leading-relaxed text-[#6E6E73] dark:text-[#A1A1A6]">
                        {item.description}
                      </p>
                    </article>
                  </ScrollReveal>
                )
              })}
            </div>
          </div>
        </section>
      )
    }

    case "checklist-cards": {
      return (
        <section
          key={section.id}
          aria-labelledby={`${section.id}-heading`}
          className={`relative py-16 md:py-24 px-4 sm:px-6 lg:px-8 ${bgClass} transition-colors duration-300`}
        >
          <div className="max-w-6xl mx-auto">
            <ScrollReveal>
              <div className="max-w-2xl mb-12">
                {section.eyebrow && (
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-600 mb-3">
                    {section.eyebrow}
                  </p>
                )}
                <h2
                  id={`${section.id}-heading`}
                  className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1D1D1F] dark:text-white"
                >
                  {section.heading}
                </h2>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {section.items.map((item, idx) => (
                <ScrollReveal key={item} delayMs={(idx % 3) * 60}>
                  <div className="h-full rounded-2xl bg-[#FFFFFF] dark:bg-[#1D1D1F] p-5 sm:p-6 ring-1 ring-black/5 dark:ring-white/10 shadow-[0_2px_16px_rgba(0,0,0,0.05)] flex items-start gap-3.5 transition-[transform,box-shadow] duration-200 md:hover:-translate-y-0.5">
                    <CheckCircle2
                      className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <p className="text-[15px] font-medium text-[#1D1D1F] dark:text-white leading-snug">
                      {item}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )
    }

    case "town-cards": {
      return (
        <section
          key={section.id}
          aria-labelledby={`${section.id}-heading`}
          className={`relative py-16 md:py-24 px-4 sm:px-6 lg:px-8 ${bgClass} transition-colors duration-300`}
        >
          <div className="max-w-6xl mx-auto">
            <ScrollReveal>
              <div className="max-w-2xl mb-12">
                {section.eyebrow && (
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-600 mb-3">
                    {section.eyebrow}
                  </p>
                )}
                <h2
                  id={`${section.id}-heading`}
                  className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1D1D1F] dark:text-white"
                >
                  {section.heading}
                </h2>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {section.towns.map((town, idx) => (
                <ScrollReveal key={town.name} delayMs={idx * 70}>
                  <article className="h-full rounded-[28px] bg-[#FFFFFF] dark:bg-[#1D1D1F] p-7 ring-1 ring-black/5 dark:ring-white/10 shadow-[0_2px_20px_rgba(0,0,0,0.06)] transition-[transform,box-shadow] duration-300 md:hover:-translate-y-1">
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-600 dark:text-red-400 mb-3">
                      <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Nearby Town</span>
                    </div>
                    <h3 className="text-xl font-bold text-[#1D1D1F] dark:text-white mb-2">
                      {town.name}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-[#6E6E73] dark:text-[#A1A1A6]">
                      {town.description}
                    </p>
                  </article>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal delayMs={120}>
              <p className="mt-6 text-sm sm:text-base text-[#6E6E73] dark:text-[#A1A1A6]">
                {section.note}
              </p>
            </ScrollReveal>
          </div>
        </section>
      )
    }
  }
}

export default function LocalServicePage({
  content,
}: {
  content: LocalPageContent
}) {
  const pageUrl = `${SITE}/${content.slug}`

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE },
      { "@type": "ListItem", position: 2, name: "India", item: `${SITE}/india` },
      {
        "@type": "ListItem",
        position: 3,
        name: "Baramati",
        item: `${SITE}/india#baramati-services`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: content.breadcrumbLabel,
        item: pageUrl,
      },
    ],
  }

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: content.serviceSchema.name,
    description: content.serviceSchema.description,
    url: pageUrl,
    provider: { "@id": `${SITE}/#organization` },
    areaServed: content.areasServed.towns.map((town) => ({
      "@type": "City",
      name: town,
    })),
  }

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: content.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answerSegments.map((s) => s.text).join(""),
      },
    })),
  }

  const mapsEmbedSrc =
    "https://maps.google.com/maps?q=The%20Vidya%20Tower%2C%20Pencil%20Chowk%2C%20Baramati%2C%20Maharashtra%20413102&t=&z=16&ie=UTF8&iwloc=&output=embed"

  // Track alternating white/grey bands cleanly
  let sectionGreyToggle = true

  return (
    <div className="min-h-screen bg-[var(--section-white)] text-[#1D1D1F] dark:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumbSchema, serviceSchema, faqSchema]),
        }}
      />

      <Navigation />

      <main id="main" tabIndex={-1}>
        {/* 1 & 2. Breadcrumbs + Hero + Answer Block */}
        <section className="pt-28 sm:pt-32 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 bg-[var(--section-white)]">
          <div className="max-w-6xl mx-auto">
            <nav aria-label="Breadcrumb" className="mb-7">
              <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-[#6E6E73] dark:text-[#A1A1A6]">
                <li>
                  <Link
                    href="/"
                    className="hover:text-red-600 transition-colors"
                  >
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="w-3.5 h-3.5" />
                </li>
                <li>
                  <Link
                    href="/india"
                    className="hover:text-red-600 transition-colors"
                  >
                    India
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="w-3.5 h-3.5" />
                </li>
                <li>
                  <Link
                    href="/india#baramati-services"
                    className="hover:text-red-600 transition-colors"
                  >
                    Baramati
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="w-3.5 h-3.5" />
                </li>
                <li
                  aria-current="page"
                  className="font-medium text-[#1D1D1F] dark:text-white"
                >
                  {content.breadcrumbLabel}
                </li>
              </ol>
            </nav>

            <div className="max-w-4xl">
              <p className="inline-flex items-center gap-2 rounded-full bg-red-50 dark:bg-red-950/50 border border-red-200/70 dark:border-red-900/60 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-red-600 dark:text-red-400 mb-5">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{content.hero.eyebrow}</span>
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#1D1D1F] dark:text-white leading-[1.08] mb-6">
                {content.hero.h1}
              </h1>

              {/* Plain-text Answer Block inside first 100 words for Google & AI answer engines */}
              <p className="text-lg sm:text-xl leading-relaxed text-[#6E6E73] dark:text-[#A1A1A6] max-w-3xl mb-8">
                {content.answerBlock}
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-10">
                <WhatsAppCta
                  page={content.slug}
                  position="hero"
                  label={content.hero.whatsappLabel}
                  prefill={content.hero.whatsappPrefill}
                  variant="primary"
                />
                <Link
                  href={content.hero.secondaryHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm sm:text-base font-semibold text-[#1D1D1F] dark:text-white bg-[#F5F5F7] dark:bg-white/10 hover:bg-neutral-200/80 dark:hover:bg-white/15 ring-1 ring-black/5 dark:ring-white/10 transition-all duration-200 active:scale-[0.98]"
                >
                  <span>{content.hero.secondaryLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>

              {/* Trust Row */}
              <div className="flex flex-wrap gap-2.5 pt-2">
                {content.hero.trustRow.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-2 rounded-full bg-[#F5F5F7] dark:bg-[#1D1D1F] px-4 py-2 text-xs sm:text-sm font-medium text-[#1D1D1F] dark:text-neutral-200 ring-1 ring-black/5 dark:ring-white/10"
                  >
                    <Check
                      className="w-3.5 h-3.5 text-red-600 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. Content Sections (conditional per page) */}
        {content.sections.map((section) => {
          const isGrey = sectionGreyToggle
          sectionGreyToggle = !sectionGreyToggle
          return renderSection(section, content, isGrey)
        })}

        {/* 4. Pricing / Plans Block (conditional) */}
        {content.pricing && (
          <section
            aria-labelledby="local-pricing-heading"
            className={`py-16 md:py-24 px-4 sm:px-6 lg:px-8 transition-colors duration-300 ${
              sectionGreyToggle
                ? "bg-[var(--section-grey)]"
                : "bg-[var(--section-white)]"
            }`}
          >
            {(() => {
              sectionGreyToggle = !sectionGreyToggle
              return null
            })()}
            <div className="max-w-6xl mx-auto">
              {content.pricing.variant === "plans" && (
                <>
                  <ScrollReveal>
                    <div className="max-w-2xl mb-12">
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-600 mb-3">
                        Plans &amp; Scope
                      </p>
                      <h2
                        id="local-pricing-heading"
                        className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1D1D1F] dark:text-white"
                      >
                        {content.pricing.heading}
                      </h2>
                    </div>
                  </ScrollReveal>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {content.pricing.plans.map((plan, idx) => (
                      <ScrollReveal key={plan.name} delayMs={idx * 75}>
                        <article
                          className={`relative h-full rounded-[28px] md:rounded-[32px] bg-[#FFFFFF] dark:bg-[#1D1D1F] p-8 flex flex-col justify-between transition-[transform,box-shadow] duration-300 md:hover:-translate-y-1 ${
                            plan.badge
                              ? "ring-2 ring-red-600 shadow-[0_8px_32px_rgba(220,38,38,0.12)]"
                              : "ring-1 ring-black/5 dark:ring-white/10 shadow-[0_2px_20px_rgba(0,0,0,0.06)]"
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2 mb-3">
                              <h3 className="text-2xl font-bold text-[#1D1D1F] dark:text-white">
                                {plan.name}
                              </h3>
                              {plan.badge && (
                                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-red-600 text-white">
                                  {plan.badge}
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-[#6E6E73] dark:text-[#A1A1A6] mb-5">
                              {plan.bestFor}
                            </p>
                            <p className="text-lg font-semibold text-[#1D1D1F] dark:text-white pb-5 mb-5 border-b border-black/10 dark:border-white/10">
                              {plan.price || "Custom quote in 24 hours"}
                            </p>
                            <ul className="space-y-3 mb-8">
                              {plan.includes.map((feat) => (
                                <li
                                  key={feat}
                                  className="flex items-start gap-3 text-[15px] text-[#1D1D1F] dark:text-neutral-200"
                                >
                                  <Check
                                    className="w-4 h-4 text-red-600 shrink-0 mt-1"
                                    aria-hidden="true"
                                  />
                                  <span>{feat}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <WhatsAppCta
                            page={content.slug}
                            position="mid"
                            label={`Quote for ${plan.name}`}
                            prefill={`Hi Cybexonics, I'd like a quote for the ${plan.name} website plan in Baramati.`}
                            variant={plan.badge ? "primary" : "dark"}
                            className="w-full"
                          />
                        </article>
                      </ScrollReveal>
                    ))}
                  </div>

                  <ScrollReveal delayMs={120}>
                    <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm sm:text-base text-[#6E6E73] dark:text-[#A1A1A6]">
                      <p>{content.pricing.note}</p>
                      {content.pricing.pricingLinkHref &&
                        content.pricing.pricingLinkText && (
                          <Link
                            href={content.pricing.pricingLinkHref}
                            className="shrink-0 font-semibold text-red-600 dark:text-red-400 hover:underline underline-offset-4"
                          >
                            {content.pricing.pricingLinkText} →
                          </Link>
                        )}
                    </div>
                  </ScrollReveal>
                </>
              )}

              {content.pricing.variant === "banner" && (
                <ScrollReveal>
                  <div className="rounded-[28px] md:rounded-[32px] bg-[#FFFFFF] dark:bg-[#1D1D1F] p-8 sm:p-12 ring-1 ring-black/5 dark:ring-white/10 shadow-[0_2px_20px_rgba(0,0,0,0.06)] flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                    <div className="max-w-2xl">
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-600 mb-3">
                        Pricing
                      </p>
                      <h2
                        id="local-pricing-heading"
                        className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1D1D1F] dark:text-white mb-3"
                      >
                        {content.pricing.heading}
                      </h2>
                      <p className="text-base sm:text-lg leading-relaxed text-[#6E6E73] dark:text-[#A1A1A6]">
                        {content.pricing.description}
                      </p>
                    </div>
                    <div className="shrink-0">
                      <WhatsAppCta
                        page={content.slug}
                        position="mid"
                        label={content.pricing.ctaLabel}
                        prefill={content.hero.whatsappPrefill}
                        variant="primary"
                      />
                    </div>
                  </div>
                </ScrollReveal>
              )}

              {content.pricing.variant === "highlight-basic" && (
                <ScrollReveal>
                  <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-8 items-center rounded-[28px] md:rounded-[32px] bg-[#FFFFFF] dark:bg-[#1D1D1F] p-8 sm:p-12 ring-1 ring-black/5 dark:ring-white/10 shadow-[0_2px_20px_rgba(0,0,0,0.06)]">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-600 mb-3">
                        Recommended Plan
                      </p>
                      <h2
                        id="local-pricing-heading"
                        className="text-3xl font-bold tracking-tight text-[#1D1D1F] dark:text-white mb-2"
                      >
                        {content.pricing.heading}
                      </h2>
                      <p className="text-base text-[#6E6E73] dark:text-[#A1A1A6] mb-6">
                        {content.pricing.plan.name} plan —{" "}
                        {content.pricing.plan.bestFor}
                      </p>
                      <p className="text-sm sm:text-base text-[#6E6E73] dark:text-[#A1A1A6] mb-6">
                        {content.pricing.noteSegments.map((seg, i) =>
                          seg.href ? (
                            <Link
                              key={`${seg.href}-${i}`}
                              href={seg.href}
                              className="font-semibold text-red-600 dark:text-red-400 underline underline-offset-4"
                            >
                              {seg.text}
                            </Link>
                          ) : (
                            <span key={i}>{seg.text}</span>
                          )
                        )}
                      </p>
                      <WhatsAppCta
                        page={content.slug}
                        position="mid"
                        label="Get Basic Plan Quote"
                        prefill={content.hero.whatsappPrefill}
                        variant="primary"
                      />
                    </div>

                    <div className="rounded-3xl bg-[#F5F5F7] dark:bg-white/5 p-6 sm:p-8">
                      <p className="text-lg font-bold text-[#1D1D1F] dark:text-white mb-4">
                        {content.pricing.plan.name} includes:
                      </p>
                      <ul className="space-y-3">
                        {content.pricing.plan.includes.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-3 text-[15px] text-[#1D1D1F] dark:text-neutral-200"
                          >
                            <CheckCircle2
                              className="w-5 h-5 text-red-600 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </ScrollReveal>
              )}
            </div>
          </section>
        )}

        {/* Industries Chips (conditional) */}
        {content.industries && (
          <section
            aria-labelledby="local-industries-heading"
            className={`py-14 md:py-20 px-4 sm:px-6 lg:px-8 transition-colors duration-300 ${
              sectionGreyToggle
                ? "bg-[var(--section-grey)]"
                : "bg-[var(--section-white)]"
            }`}
          >
            {(() => {
              sectionGreyToggle = !sectionGreyToggle
              return null
            })()}
            <div className="max-w-6xl mx-auto">
              <ScrollReveal>
                <h2
                  id="local-industries-heading"
                  className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1D1D1F] dark:text-white mb-8"
                >
                  {content.industries.heading}
                </h2>
                <div className="flex flex-wrap gap-3">
                  {content.industries.items.map((industry) => (
                    <span
                      key={industry}
                      className="rounded-full bg-[#FFFFFF] dark:bg-[#1D1D1F] px-5 py-2.5 text-sm sm:text-base font-medium text-[#1D1D1F] dark:text-neutral-200 ring-1 ring-black/10 dark:ring-white/10 shadow-[0_1px_6px_rgba(0,0,0,0.04)]"
                    >
                      {industry}
                    </span>
                  ))}
                </div>
              </ScrollReveal>
            </div>
          </section>
        )}

        {/* 5. Case Studies Row */}
        <section
          aria-labelledby="local-case-studies-heading"
          className={`py-16 md:py-24 px-4 sm:px-6 lg:px-8 transition-colors duration-300 ${
            sectionGreyToggle
              ? "bg-[var(--section-grey)]"
              : "bg-[var(--section-white)]"
          }`}
        >
          {(() => {
            sectionGreyToggle = !sectionGreyToggle
            return null
          })()}
          <div className="max-w-6xl mx-auto">
            <ScrollReveal>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-600 mb-3">
                    Client Work
                  </p>
                  <h2
                    id="local-case-studies-heading"
                    className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1D1D1F] dark:text-white"
                  >
                    {content.caseStudies.heading}
                  </h2>
                </div>
                {content.caseStudies.footerLink && (
                  <Link
                    href={content.caseStudies.footerLink.href}
                    className="inline-flex items-center gap-1.5 text-sm sm:text-base font-semibold text-red-600 dark:text-red-400 hover:underline underline-offset-4"
                  >
                    <span>{content.caseStudies.footerLink.label}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </ScrollReveal>

            <div
              className={`grid grid-cols-1 sm:grid-cols-2 ${
                content.caseStudies.items.length >= 4
                  ? "lg:grid-cols-4"
                  : content.caseStudies.items.length === 3
                  ? "lg:grid-cols-3"
                  : "lg:grid-cols-2"
              } gap-5`}
            >
              {content.caseStudies.items.map((item, idx) => (
                <ScrollReveal key={item.client} delayMs={idx * 70}>
                  <article className="h-full rounded-[28px] bg-[#FFFFFF] dark:bg-[#1D1D1F] p-7 ring-1 ring-black/5 dark:ring-white/10 shadow-[0_2px_20px_rgba(0,0,0,0.06)] flex flex-col justify-between transition-[transform,box-shadow] duration-300 md:hover:-translate-y-1">
                    <div>
                      <h3 className="text-xl font-bold text-[#1D1D1F] dark:text-white mb-2.5">
                        {item.client}
                      </h3>
                      <p className="text-[15px] leading-relaxed text-[#6E6E73] dark:text-[#A1A1A6]">
                        {item.whatWeBuilt}
                      </p>
                      {item.result && (
                        <p className="mt-3 pt-3 border-t border-black/5 dark:border-white/10 text-sm font-medium text-[#1D1D1F] dark:text-neutral-200">
                          {item.result}
                        </p>
                      )}
                    </div>

                    {item.href && item.linkLabel && (
                      <div className="mt-5">
                        {item.isExternal ? (
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-sm font-semibold text-red-600 dark:text-red-400 hover:underline underline-offset-4"
                          >
                            <span>{item.linkLabel}</span>
                            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                          </a>
                        ) : (
                          <Link
                            href={item.href}
                            className="inline-flex items-center gap-1 text-sm font-semibold text-red-600 dark:text-red-400 hover:underline underline-offset-4"
                          >
                            <span>{item.linkLabel}</span>
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </Link>
                        )}
                      </div>
                    )}
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Process Steps (conditional 4-step numbered timeline) */}
        {content.process && (
          <section
            aria-labelledby="local-process-heading"
            className={`py-16 md:py-24 px-4 sm:px-6 lg:px-8 transition-colors duration-300 ${
              sectionGreyToggle
                ? "bg-[var(--section-grey)]"
                : "bg-[var(--section-white)]"
            }`}
          >
            {(() => {
              sectionGreyToggle = !sectionGreyToggle
              return null
            })()}
            <div className="max-w-6xl mx-auto">
              <ScrollReveal>
                <div className="max-w-2xl mb-12">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-600 mb-3">
                    Process
                  </p>
                  <h2
                    id="local-process-heading"
                    className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1D1D1F] dark:text-white"
                  >
                    {content.process.heading}
                  </h2>
                </div>
              </ScrollReveal>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {content.process.steps.map((step, idx) => (
                  <ScrollReveal key={step.step} delayMs={idx * 75}>
                    <article className="h-full rounded-[28px] bg-[#FFFFFF] dark:bg-[#1D1D1F] p-7 ring-1 ring-black/5 dark:ring-white/10 shadow-[0_2px_20px_rgba(0,0,0,0.06)]">
                      <span className="w-10 h-10 rounded-full bg-red-600 text-white text-sm font-bold flex items-center justify-center mb-5 tabular-nums">
                        0{step.step}
                      </span>
                      <h3 className="text-lg font-bold text-[#1D1D1F] dark:text-white mb-2">
                        {step.title}
                      </h3>
                      <p className="text-[15px] leading-relaxed text-[#6E6E73] dark:text-[#A1A1A6]">
                        {step.description}
                      </p>
                    </article>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 7. FAQ Accordion (all FAQs rendered in HTML DOM) */}
        <section
          aria-labelledby="local-faq-heading"
          className={`py-16 md:py-24 px-4 sm:px-6 lg:px-8 transition-colors duration-300 ${
            sectionGreyToggle
              ? "bg-[var(--section-grey)]"
              : "bg-[var(--section-white)]"
          }`}
        >
          {(() => {
            sectionGreyToggle = !sectionGreyToggle
            return null
          })()}
          <div className="max-w-4xl mx-auto">
            <ScrollReveal>
              <div className="mb-10">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-600 mb-3">
                  FAQ
                </p>
                <h2
                  id="local-faq-heading"
                  className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1D1D1F] dark:text-white"
                >
                  Frequently asked questions
                </h2>
              </div>
            </ScrollReveal>

            <FaqAccordion faqs={content.faqs} />
          </div>
        </section>

        {/* 8. Related Services in Baramati + Areas Served */}
        <section
          aria-labelledby="local-related-heading"
          className={`py-16 md:py-24 px-4 sm:px-6 lg:px-8 transition-colors duration-300 ${
            sectionGreyToggle
              ? "bg-[var(--section-grey)]"
              : "bg-[var(--section-white)]"
          }`}
        >
          <div className="max-w-6xl mx-auto space-y-14">
            <div>
              <ScrollReveal>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-600 mb-3">
                  Explore More
                </p>
                <h2
                  id="local-related-heading"
                  className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1D1D1F] dark:text-white mb-8"
                >
                  Related services in Baramati
                </h2>
              </ScrollReveal>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {content.relatedLinks.map((link, idx) => (
                  <ScrollReveal key={link.href} delayMs={idx * 70}>
                    <Link
                      href={link.href}
                      className="group block h-full rounded-[28px] bg-[#FFFFFF] dark:bg-[#1D1D1F] p-7 ring-1 ring-black/5 dark:ring-white/10 shadow-[0_2px_20px_rgba(0,0,0,0.06)] transition-[transform,box-shadow] duration-300 md:hover:-translate-y-1 md:hover:shadow-[0_12px_32px_rgba(0,0,0,0.09)]"
                    >
                      <h3 className="text-lg font-bold text-[#1D1D1F] dark:text-white group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors mb-2 capitalize-first flex items-center justify-between gap-2">
                        <span>{link.label}</span>
                        <ArrowRight
                          className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </h3>
                      <p className="text-[15px] leading-relaxed text-[#6E6E73] dark:text-[#A1A1A6]">
                        {link.description}
                      </p>
                    </Link>
                  </ScrollReveal>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#6E6E73] dark:text-[#A1A1A6]">
                <span className="font-semibold text-[#1D1D1F] dark:text-white">
                  Helpful pages:
                </span>
                <Link
                  href="/india"
                  className="hover:text-red-600 underline underline-offset-4"
                >
                  India Services
                </Link>
                <Link
                  href="/pricing"
                  className="hover:text-red-600 underline underline-offset-4"
                >
                  Pricing Plans
                </Link>
                <Link
                  href="/portfolio"
                  className="hover:text-red-600 underline underline-offset-4"
                >
                  Portfolio
                </Link>
                <Link
                  href="/contact"
                  className="hover:text-red-600 underline underline-offset-4"
                >
                  Contact Us
                </Link>
              </div>
            </div>

            <ScrollReveal>
              <div className="rounded-[28px] bg-[#FFFFFF] dark:bg-[#1D1D1F] p-7 sm:p-8 ring-1 ring-black/5 dark:ring-white/10 shadow-[0_2px_20px_rgba(0,0,0,0.06)]">
                <h2 className="text-xl font-bold text-[#1D1D1F] dark:text-white mb-2">
                  {content.areasServed.heading}
                </h2>
                <p className="text-[15px] sm:text-base text-[#6E6E73] dark:text-[#A1A1A6]">
                  {content.areasServed.description}
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        <StudyLinks category={content.slug === "seo-services-baramati" ? "SEO, AEO and GEO"
          : content.slug === "app-development-company-baramati" ? "App Development" : "Website Development"} />
        {/* 9. Final CTA Band + NAP + Lazy-Loaded Google Maps Embed */}
        <section
          aria-labelledby="local-final-cta-heading"
          className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-[#1D1D1F] text-white"
        >
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-400 mb-3">
                  Visit or Message Us
                </p>
                <h2
                  id="local-final-cta-heading"
                  className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-6 leading-tight"
                >
                  {content.finalCta.heading}
                </h2>

                <div className="flex flex-col sm:flex-row gap-4 mb-10">
                  <WhatsAppCta
                    page={content.slug}
                    position="final"
                    label={content.finalCta.buttonLabel}
                    prefill={content.hero.whatsappPrefill}
                    variant="primary"
                  />
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm sm:text-base font-semibold bg-white/10 hover:bg-white/15 text-white border border-white/15 transition-colors"
                  >
                    <span>Send Contact Form</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>

                {/* NAP Block */}
                <address className="not-italic space-y-3 text-sm sm:text-base text-neutral-300 border-t border-white/10 pt-6">
                  <p className="font-semibold text-white">
                    Cybexonics IT Consultants Pvt. Ltd.
                  </p>
                  <p className="flex items-start gap-2.5">
                    <MapPin
                      className="w-4 h-4 text-red-400 shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>
                      Office No. 4, 1st Floor, The Vidya Tower, Pencil Chowk,
                      Baramati, Maharashtra 413102
                    </span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Phone
                      className="w-4 h-4 text-red-400 shrink-0"
                      aria-hidden="true"
                    />
                    <a
                      href="tel:+919604902393"
                      className="hover:text-white transition-colors"
                    >
                      +91 9604902393
                    </a>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Mail
                      className="w-4 h-4 text-red-400 shrink-0"
                      aria-hidden="true"
                    />
                    <a
                      href="mailto:aayush@cybexonics.com"
                      className="hover:text-white transition-colors"
                    >
                      aayush@cybexonics.com
                    </a>
                  </p>
                </address>
              </div>

              {/* Lazy-loaded Google Maps Embed with fixed height for zero CLS */}
              <div className="rounded-[28px] overflow-hidden border border-white/10 bg-neutral-900 shadow-2xl">
                <div className="relative w-full h-[280px] sm:h-[340px]">
                  <iframe
                    title="Cybexonics Baramati office location on Google Maps"
                    src={mapsEmbedSrc}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="absolute inset-0 w-full h-full border-0"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <StickyWhatsAppBar
        page={content.slug}
        label={content.hero.whatsappLabel}
        prefill={content.hero.whatsappPrefill}
      />
    </div>
  )
}
