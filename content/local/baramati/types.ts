export type SectionIconName =
  | "globe"
  | "shopping-bag"
  | "briefcase"
  | "layout"
  | "refresh-cw"
  | "code"
  | "map-pin"
  | "search"
  | "zap"
  | "message-circle"
  | "file-text"
  | "smartphone"
  | "utensils"
  | "graduation-cap"
  | "sprout"
  | "users"
  | "rocket"
  | "trending-up"
  | "bar-chart"
  | "star"
  | "sparkles"
  | "shield-check"
  | "clock"
  | "check-circle"

export interface LocalRichSegment {
  text: string
  href?: string
}

export interface LocalCardItem {
  title: string
  description: string
  icon: SectionIconName
}

export type LocalSectionVariant =
  | {
      id: string
      type: "icon-grid"
      eyebrow?: string
      heading: string
      subheading?: string
      items: LocalCardItem[]
      columns?: 2 | 3
    }
  | {
      id: string
      type: "bento-reasons"
      eyebrow?: string
      heading: string
      items: LocalCardItem[]
    }
  | {
      id: string
      type: "editorial-spotlight"
      eyebrow?: string
      heading: string
      body: string
      highlights: string[]
      ctaLabel: string
    }
  | {
      id: string
      type: "comparison-two-col"
      eyebrow?: string
      heading: string
      columns: {
        title: string
        badge?: string
        description: string
        points: string[]
      }[]
      note: string
    }
  | {
      id: string
      type: "numbered-checklist"
      eyebrow?: string
      heading: string
      items: string[]
    }
  | {
      id: string
      type: "visual-flow-3"
      eyebrow?: string
      heading: string
      steps: {
        step: string
        title: string
        description: string
      }[]
    }
  | {
      id: string
      type: "deliverables-checklist"
      eyebrow?: string
      heading: string
      items: string[]
    }
  | {
      id: string
      type: "timeline-milestones"
      eyebrow?: string
      heading: string
      milestones: {
        period: string
        description: string
      }[]
      note: string
    }
  | {
      id: string
      type: "three-pillar-cards"
      eyebrow?: string
      heading: string
      items: LocalCardItem[]
    }
  | {
      id: string
      type: "checklist-cards"
      eyebrow?: string
      heading: string
      items: string[]
    }
  | {
      id: string
      type: "town-cards"
      eyebrow?: string
      heading: string
      towns: {
        name: string
        description: string
      }[]
      note: string
    }

export interface LocalPricingPlan {
  name: string
  bestFor: string
  includes: string[]
  price?: string
  badge?: string
}

export type LocalPricingBlock =
  | {
      variant: "plans"
      heading: string
      plans: LocalPricingPlan[]
      note: string
      pricingLinkText?: string
      pricingLinkHref?: string
    }
  | {
      variant: "banner"
      heading: string
      description: string
      ctaLabel: string
    }
  | {
      variant: "highlight-basic"
      heading: string
      plan: LocalPricingPlan
      noteSegments: LocalRichSegment[]
    }

export interface LocalProcessStep {
  step: number
  title: string
  description: string
}

export interface LocalCaseStudy {
  client: string
  whatWeBuilt: string
  result?: string
  href?: string
  linkLabel?: string
  isExternal?: boolean
}

export interface LocalFaqItem {
  question: string
  answerSegments: LocalRichSegment[]
}

export interface LocalRelatedLink {
  label: string
  href: string
  description: string
}

export interface LocalPageContent {
  slug: string
  breadcrumbLabel: string
  meta: {
    title: string
    description: string
  }
  serviceSchema: {
    name: string
    description: string
  }
  hero: {
    eyebrow: string
    h1: string
    whatsappLabel: string
    whatsappPrefill: string
    secondaryLabel: string
    secondaryHref: string
    trustRow: string[]
  }
  answerBlock: string
  sections: LocalSectionVariant[]
  pricing?: LocalPricingBlock
  industries?: {
    heading: string
    items: string[]
  }
  process?: {
    heading: string
    steps: LocalProcessStep[]
  }
  caseStudies: {
    heading: string
    items: LocalCaseStudy[]
    footerLink?: {
      label: string
      href: string
    }
  }
  faqs: LocalFaqItem[]
  relatedLinks: LocalRelatedLink[]
  areasServed: {
    heading: string
    description: string
    towns: string[]
  }
  finalCta: {
    heading: string
    buttonLabel: string
  }
}
