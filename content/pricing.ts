export type PricingPackageId =
  | "essential"
  | "professional"
  | "advanced"
  | "android-app"
  | "ios-app"
  | "hybrid-app"
  | "cybexonics-360"

export type PricingPackageLabel =
  | "Essential Website (₹9,999)"
  | "Professional Website (Starting at ₹14,999)"
  | "Advanced Website (Starting at ₹21,999)"
  | "Android Application (Starting at ₹75,000)"
  | "iOS Application (Starting at ₹99,000)"
  | "Android + iOS Application (Custom Pricing)"
  | "Cybexonics 360° (Custom Pricing)"

export const ALL_PACKAGE_LABELS: readonly PricingPackageLabel[] = [
  "Essential Website (₹9,999)",
  "Professional Website (Starting at ₹14,999)",
  "Advanced Website (Starting at ₹21,999)",
  "Android Application (Starting at ₹75,000)",
  "iOS Application (Starting at ₹99,000)",
  "Android + iOS Application (Custom Pricing)",
  "Cybexonics 360° (Custom Pricing)",
] as const

export interface WebsitePlan {
  id: "essential" | "professional" | "advanced"
  icon: "layers" | "rocket" | "gem"
  name: string
  packageLabel: PricingPackageLabel
  badge?: string
  pricePrefix?: string
  price: string
  priceSubtext?: string
  tagline: string
  description: string
  featuresHeading: string
  initialFeatureCount: number
  features: string[]
  bestSuitedFor: string
  bestSuitedTags: string[]
  pricingNote?: string
  ctaLabel: string
  recommended?: boolean
}

export const WEBSITE_PLANS: WebsitePlan[] = [
  {
    id: "essential",
    icon: "layers",
    name: "Essential",
    packageLabel: "Essential Website (₹9,999)",
    price: "₹9,999",
    priceSubtext: "Fixed base package price",
    tagline: "Establish Your Online Presence.",
    description:
      "Modern, responsive websites for businesses ready to establish their online presence.",
    featuresHeading: "Key Features",
    initialFeatureCount: 6,
    features: [
      "5–7 Website Pages",
      "Standard Modern Design",
      "Premium Technology — React.js",
      "Mobile & Tablet Responsive Design",
      "Complimentary Hosting for 1 Year",
      "Contact & Enquiry Form",
      "WhatsApp Integration",
      "Google Maps Integration",
      "Basic SEO Setup",
      "SSL Certificate",
      "Website Deployment",
    ],
    bestSuitedFor:
      "Local businesses, clinics, restaurants, consultants, coaching institutes, salons and small service providers.",
    bestSuitedTags: [
      "Local Businesses",
      "Clinics",
      "Restaurants",
      "Consultants",
      "Salons",
      "Coaching Institutes",
    ],
    ctaLabel: "Get Started",
  },
  {
    id: "professional",
    icon: "rocket",
    name: "Professional",
    packageLabel: "Professional Website (Starting at ₹14,999)",
    badge: "RECOMMENDED",
    pricePrefix: "Starting at",
    price: "₹14,999",
    tagline: "Elevate Your Brand.",
    description:
      "Fully customized websites with premium UI/UX design, built around your brand.",
    featuresHeading: "Key Features",
    initialFeatureCount: 6,
    features: [
      "10+ Website Pages",
      "Fully Custom-Designed Pages",
      "Premium UI/UX Design",
      "Strategic Use of White Space",
      "Custom Brand Styling & Typography",
      "React.js / Next.js Development",
      "Smooth Animations & Transitions",
      "Advanced Responsive Design",
      "Performance Optimization",
      "On-Page SEO Setup",
      "Google Analytics Integration",
      "Lead Generation Forms",
      "SSL Certificate & Deployment",
    ],
    bestSuitedFor:
      "Growing startups, corporate companies, real estate agencies, educational institutions, healthcare organizations, manufacturers and established businesses.",
    bestSuitedTags: [
      "Startups",
      "Corporate",
      "Real Estate",
      "Education",
      "Healthcare",
      "Manufacturing",
    ],
    ctaLabel: "Build My Website",
    recommended: true,
  },
  {
    id: "advanced",
    icon: "gem",
    name: "Advanced",
    packageLabel: "Advanced Website (Starting at ₹21,999)",
    pricePrefix: "Starting at",
    price: "₹21,999",
    tagline: "Go Beyond a Website.",
    description:
      "Feature-rich websites with e-commerce, custom functionality and interactive experiences.",
    featuresHeading: "Available Features",
    initialFeatureCount: 6,
    features: [
      "Custom Website Architecture",
      "Premium UI/UX & Interactive Design",
      "Advanced Scroll Effects",
      "GSAP Animations & Micro-interactions",
      "Dynamic Pages & Content",
      "E-Commerce Functionality",
      "Product & Inventory Management",
      "Shopping Cart & Checkout",
      "Payment Gateway Integration",
      "Customer Login & Authentication",
      "Custom Admin Dashboard",
      "Database & Backend Integration",
      "Third-Party API Integration",
      "Advanced Performance Optimization",
      "Technical SEO Setup",
    ],
    bestSuitedFor:
      "E-commerce brands, online stores, booking platforms, subscription businesses, membership platforms, product-based companies and businesses requiring complex websites.",
    bestSuitedTags: [
      "E-Commerce",
      "Online Stores",
      "Booking Platforms",
      "Subscriptions",
      "Membership Platforms",
    ],
    pricingNote:
      "Features are selected according to your requirements. Final pricing depends on project complexity, functionality and integrations.",
    ctaLabel: "Discuss My Project",
  },
]

export interface MobilePlatformOption {
  id: "android-app" | "ios-app" | "hybrid-app"
  title: string
  pricePrefix?: string
  price: string
  sublabel?: string
  packageLabel: PricingPackageLabel
  platform: "android" | "ios" | "both"
}

export const MOBILE_APP_DATA = {
  eyebrow: "MOBILE APP DEVELOPMENT",
  headingPrefix: "Your Business.",
  headingHighlight: "In Every Pocket.",
  description:
    "From the first screen to the official app store launch, we handle the complete mobile application development process.",
  platforms: [
    {
      id: "android-app",
      title: "Android Application",
      pricePrefix: "Starting at",
      price: "₹75,000",
      packageLabel: "Android Application (Starting at ₹75,000)",
      platform: "android",
    },
    {
      id: "ios-app",
      title: "iOS Application",
      pricePrefix: "Starting at",
      price: "₹99,000",
      packageLabel: "iOS Application (Starting at ₹99,000)",
      platform: "ios",
    },
    {
      id: "hybrid-app",
      title: "Android + iOS",
      price: "Custom Pricing",
      sublabel: "Contact Us",
      packageLabel: "Android + iOS Application (Custom Pricing)",
      platform: "both",
    },
  ] as MobilePlatformOption[],
  features: [
    "Business Requirement Analysis",
    "Application Planning & Architecture",
    "Custom Mobile UI/UX Design",
    "Application Development",
    "Backend & API Integration as Required",
    "Functional Testing",
    "Bug Fixing & Debugging",
    "Performance Optimization",
    "Device Compatibility Testing",
    "Google Play Store Submission",
    "Apple App Store Submission",
    "Publication Assistance",
  ],
  journey: ["Design", "Develop", "Test", "Debug", "Publish"],
  supportingHeading: "We Design. We Develop. We Test. We Launch.",
  supportingDescription:
    "We take care of your application throughout development, testing, debugging and store submission, supporting you through the publication process.",
  bestSuitedFor:
    "Delivery businesses, healthcare providers, educational platforms, booking services, e-commerce brands, startups and businesses looking to offer mobile-first experiences.",
  ctaLabel: "Discuss My App",
  disclaimer:
    "Developer account fees and third-party charges may apply separately. App publication is subject to approval by Google and Apple.",
}

export interface ProcessStep360 {
  number: string
  title: string
  description: string
  icon: "compass" | "search" | "bar-chart" | "layers" | "cpu" | "rocket"
}

export const CYBEXONICS_360_DATA = {
  eyebrow: "COMPLETE BUSINESS SOLUTIONS",
  serviceName: "CYBEXONICS 360°",
  packageLabel: "Cybexonics 360° (Custom Pricing)" as PricingPackageLabel,
  headingPrefix: "We Investigate Before You",
  headingHighlight: "Invest.",
  supportingHeading: "One Business. One Connected Digital Ecosystem.",
  serviceSummary: "Website + Mobile Application + Business Technology Consulting",
  pricingLabel: "Custom Pricing",
  description:
    "Every business is different. Before we build anything, we take the time to understand your business, investigate your challenges and identify where your technology investment can deliver the greatest value.",
  steps: [
    {
      number: "01",
      title: "We Understand",
      description:
        "We understand your business model, customers, daily operations, challenges and long-term objectives.",
      icon: "compass",
    },
    {
      number: "02",
      title: "We Investigate",
      description:
        "We investigate your existing processes, operational challenges, market opportunities and technology requirements to determine which solutions make sense for your business.",
      icon: "search",
    },
    {
      number: "03",
      title: "We Evaluate Your Investment",
      description:
        "We assess how your technology investment could benefit your business through reduced operational costs, improved efficiency, increased sales opportunities and better customer experiences.",
      icon: "bar-chart",
    },
    {
      number: "04",
      title: "We Strategize",
      description:
        "We create a personalized technology roadmap outlining recommended solutions, features, development priorities, estimated costs and expected business outcomes.",
      icon: "layers",
    },
    {
      number: "05",
      title: "We Engineer",
      description:
        "We design and develop your website, mobile application and supporting business systems as one connected solution.",
      icon: "cpu",
    },
    {
      number: "06",
      title: "We Launch & Support",
      description:
        "We test, deploy and assist with launching your digital platforms, with ongoing support options as your business evolves.",
      icon: "rocket",
    },
  ] as ProcessStep360[],
  capabilitiesHeading: "What Your Solution Can Include",
  capabilities: [
    "Business & Technology Consulting",
    "Investment & ROI Assessment",
    "Custom Website Development",
    "Android & iOS Applications",
    "Centralized Admin Dashboard",
    "CRM & ERP Integration",
    "Business Process Automation",
    "AI-Powered Features",
    "Payment Gateway Integration",
    "Cloud Infrastructure",
    "Analytics & Reporting",
    "Maintenance & Technical Support",
  ],
  bestSuitedFor:
    "Businesses planning digital transformation, startups launching complete platforms, traditional businesses moving online and companies looking to connect their websites, applications and internal operations.",
  ctaLabel: "Schedule a Business Consultation",
}

export const PRICING_DISCLAIMER =
  "Prices are in Indian Rupees (INR). Applicable taxes, domain registration, hosting renewals, premium third-party services and additional integrations may be charged separately. Final pricing depends on project requirements and the agreed scope of work."

export interface PricingFaq {
  question: string
  answer: string
}

export const PRICING_FAQS: PricingFaq[] = [
  {
    question: "Which website package is right for my business?",
    answer:
      "Essential (₹9,999) is ideal for establishing a clean, responsive 5–7 page online presence. Professional (starting at ₹14,999) fits growing companies needing 10+ custom-designed pages, tailored branding, and on-page SEO. Advanced (starting at ₹21,999) is built for e-commerce stores, booking platforms, custom dashboards, backend integrations, or interactive experiences.",
  },
  {
    question: "Is hosting included in the website package?",
    answer:
      "The Essential website package includes complimentary hosting for 1 year. Hosting renewals and hosting setups for Professional, Advanced, and custom solutions are scoped based on your traffic and infrastructure requirements.",
  },
  {
    question: "Is domain registration included?",
    answer:
      "Domain registration is not included in the base package prices and may be charged separately. We guide you in selecting, registering, and configuring your domain under your own ownership.",
  },
  {
    question: "Can I upgrade my website later?",
    answer:
      "Yes. Because our websites are built with modern React.js and Next.js architecture, you can add pages, custom design sections, e-commerce capabilities, dashboards, or third-party integrations as your business grows.",
  },
  {
    question: "Why does advanced website development have a starting price?",
    answer:
      "Advanced websites vary widely in scope—ranging from interactive animations and dynamic pages to full e-commerce, customer authentication, payment gateways, custom admin panels, and external API integrations. Features are selected according to your requirements, so final pricing depends on project complexity, functionality, and integrations.",
  },
  {
    question: "Do you develop both Android and iOS applications?",
    answer:
      "Yes. We build dedicated Android applications starting at ₹75,000, dedicated iOS applications starting at ₹99,000, and combined Android + iOS solutions with custom pricing tailored to your feature scope.",
  },
  {
    question: "Do you handle Play Store and App Store publishing?",
    answer:
      "Yes. Our mobile app development process includes Google Play Store submission, Apple App Store submission, and publication assistance. Developer account fees and third-party charges apply separately, and final publication is subject to approval by Google and Apple.",
  },
  {
    question: "What is Cybexonics 360°?",
    answer:
      "Cybexonics 360° is our complete business technology consulting and engineering service combining website development, mobile applications, and operational systems into one connected digital ecosystem—starting with business investigation and roadmap planning before development begins.",
  },
  {
    question: "How do you evaluate my technology investment?",
    answer:
      "Before recommending what to build, we understand your business model and investigate your existing processes, challenges, and market opportunities. We then assess where a technology investment can help reduce operational friction, improve efficiency, support sales opportunities, and enhance customer experience, outlining priorities and estimated costs in a clear roadmap.",
  },
  {
    question: "Can I request a customized quotation?",
    answer:
      "Yes. Select any package or use the Plan Finder to share your requirements through our enquiry form or WhatsApp, and we will prepare a customized quotation aligned with your exact scope of work.",
  },
]

export const WHATSAPP_NUMBER = "919604902393"

export function getPricingWhatsAppUrl(
  packageLabel: string,
  extraContext?: string
): string {
  const baseMessage = extraContext
    ? `Hi Cybexonics, I'm interested in the ${packageLabel} package. ${extraContext}`
    : `Hi Cybexonics, I'd like to discuss the ${packageLabel} package for my business.`
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(baseMessage)}`
}

export function getContactPackageUrl(
  packageLabel: string,
  brief?: string
): string {
  const params = new URLSearchParams({ package: packageLabel })
  if (brief) {
    params.set("brief", brief)
  }
  return `/contact?${params.toString()}`
}

// ==========================================
// Rule-Based Plan Finder Logic (Section 5)
// ==========================================

export type SolutionTypeOption =
  | "Business Website"
  | "E-Commerce Website"
  | "Mobile Application"
  | "Website and Mobile Application"
  | "Custom Business Software"
  | "I Need Guidance"

export type BusinessTypeOption =
  | "Local Business"
  | "Startup"
  | "Established Company"
  | "E-Commerce"
  | "Educational Institution"
  | "Healthcare"
  | "Other"

export type FeatureOption =
  | "Standard Business Pages"
  | "Custom Premium Design"
  | "Online Payments"
  | "Product Management"
  | "Customer Login"
  | "Admin Dashboard"
  | "Advanced Animations"
  | "Android Application"
  | "iOS Application"
  | "Business Automation"

export type BudgetOption =
  | "Under ₹15,000"
  | "₹15,000 – ₹25,000"
  | "₹25,000 – ₹75,000"
  | "₹75,000 – ₹1,50,000"
  | "Above ₹1,50,000"
  | "Need Consultation"

export const PLAN_FINDER_QUESTIONS = {
  solutions: [
    "Business Website",
    "E-Commerce Website",
    "Mobile Application",
    "Website and Mobile Application",
    "Custom Business Software",
    "I Need Guidance",
  ] as SolutionTypeOption[],
  businesses: [
    "Local Business",
    "Startup",
    "Established Company",
    "E-Commerce",
    "Educational Institution",
    "Healthcare",
    "Other",
  ] as BusinessTypeOption[],
  features: [
    "Standard Business Pages",
    "Custom Premium Design",
    "Online Payments",
    "Product Management",
    "Customer Login",
    "Admin Dashboard",
    "Advanced Animations",
    "Android Application",
    "iOS Application",
    "Business Automation",
  ] as FeatureOption[],
  budgets: [
    "Under ₹15,000",
    "₹15,000 – ₹25,000",
    "₹25,000 – ₹75,000",
    "₹75,000 – ₹1,50,000",
    "Above ₹1,50,000",
    "Need Consultation",
  ] as BudgetOption[],
}

export interface PlanFinderAnswers {
  solution: SolutionTypeOption | ""
  business: BusinessTypeOption | ""
  features: FeatureOption[]
  budget: BudgetOption | ""
}

export interface PlanRecommendation {
  packageId: PricingPackageId
  packageName: string
  packageLabel: PricingPackageLabel
  startingPrice: string
  whyItFits: string
  relevantFeatures: string[]
  budgetAdvisory?: string
  summaryText: string
}

const BUDGET_MAX_INR: Record<BudgetOption, number | null> = {
  "Under ₹15,000": 14999,
  "₹15,000 – ₹25,000": 25000,
  "₹25,000 – ₹75,000": 75000,
  "₹75,000 – ₹1,50,000": 150000,
  "Above ₹1,50,000": 500000,
  "Need Consultation": null,
}

export function recommendPlan(answers: PlanFinderAnswers): PlanRecommendation {
  const { solution, business, features, budget } = answers

  const hasAndroid = features.includes("Android Application")
  const hasIos = features.includes("iOS Application")
  const hasAnyAppFeature = hasAndroid || hasIos
  const hasAutomation = features.includes("Business Automation")
  const hasComplexWebFeature =
    features.includes("Online Payments") ||
    features.includes("Product Management") ||
    features.includes("Customer Login") ||
    features.includes("Admin Dashboard") ||
    features.includes("Advanced Animations")
  const hasCustomDesign = features.includes("Custom Premium Design")
  const budgetCap = budget ? BUDGET_MAX_INR[budget] : null

  const buildSummary = (pkgName: string) =>
    `Plan Finder selection — Solution: ${solution || "N/A"}, Business: ${business || "N/A"}, Features: ${features.length ? features.join(", ") : "Standard"}, Budget: ${budget || "Not specified"}. Recommended: ${pkgName}.`

  // 1. Complete digital ecosystem / consulting / custom business software / combined website + mobile app / automation
  if (
    solution === "Website and Mobile Application" ||
    solution === "Custom Business Software" ||
    solution === "I Need Guidance" ||
    hasAutomation ||
    (hasAnyAppFeature &&
      (solution === "Business Website" || solution === "E-Commerce Website"))
  ) {
    const budgetAdvisory =
      budgetCap !== null && budgetCap < 100000
        ? `Your selected requirements combine multiple systems or strategic business technology needs that typically exceed the "${budget}" range. We recommend scheduling a consultation so we can investigate your priorities and phase your investment sensibly.`
        : undefined

    return {
      packageId: "cybexonics-360",
      packageName: "CYBEXONICS 360°",
      packageLabel: "Cybexonics 360° (Custom Pricing)",
      startingPrice: "Custom Pricing",
      whyItFits:
        solution === "I Need Guidance"
          ? "Because you want expert direction before committing, Cybexonics 360° starts by investigating your business operations and evaluating where your technology investment delivers the highest value."
          : "Your goals span connected digital platforms, operational automation, or custom business software. Cybexonics 360° brings consulting, engineering, and roadmap planning together as one connected ecosystem.",
      relevantFeatures: [
        "Business & Technology Consulting",
        "Investment & ROI Assessment",
        "Custom Website Development",
        "Android & iOS Applications",
        "Centralized Admin Dashboard",
        "Business Process Automation",
      ],
      budgetAdvisory,
      summaryText: buildSummary("CYBEXONICS 360°"),
    }
  }

  // 2. Dedicated Mobile Application
  if (solution === "Mobile Application" || hasAnyAppFeature) {
    if (hasAndroid && hasIos) {
      const budgetAdvisory =
        budgetCap !== null && budgetCap < 150000
          ? `Building for both Android and iOS typically requires an investment above the "${budget}" range. Let's schedule a consultation to explore phased platform launches or cross-platform architecture.`
          : undefined

      return {
        packageId: "hybrid-app",
        packageName: "Mobile App Development — Android + iOS",
        packageLabel: "Android + iOS Application (Custom Pricing)",
        startingPrice: "Custom Pricing",
        whyItFits:
          "You need to reach users on both Google Play and the Apple App Store. We architect, build, test, and assist with store publishing across both platforms.",
        relevantFeatures: [
          "Application Planning & Architecture",
          "Custom Mobile UI/UX Design",
          "Backend & API Integration as Required",
          "Device Compatibility Testing",
          "Google Play Store Submission",
          "Apple App Store Submission",
        ],
        budgetAdvisory,
        summaryText: buildSummary("Android + iOS Application"),
      }
    }

    if (hasIos && !hasAndroid) {
      const budgetAdvisory =
        budgetCap !== null && budgetCap < 99000
          ? `Dedicated iOS application development starts at ₹99,000, which is above your selected "${budget}" budget. We can walk through your feature priorities in a consultation to plan the right scope.`
          : undefined

      return {
        packageId: "ios-app",
        packageName: "Mobile App Development — iOS Application",
        packageLabel: "iOS Application (Starting at ₹99,000)",
        startingPrice: "Starting at ₹99,000",
        whyItFits:
          "Tailored for businesses launching an iOS experience—from UI/UX design and backend integration to testing and Apple App Store submission assistance.",
        relevantFeatures: [
          "Business Requirement Analysis",
          "Custom Mobile UI/UX Design",
          "Application Development",
          "Functional Testing & Debugging",
          "Apple App Store Submission",
          "Publication Assistance",
        ],
        budgetAdvisory,
        summaryText: buildSummary("iOS Application"),
      }
    }

    const budgetAdvisory =
      budgetCap !== null && budgetCap < 75000
        ? `Android application development starts at ₹75,000, which exceeds your selected "${budget}" range. We are happy to discuss a phased approach or web-first alternative in a consultation.`
        : undefined

    return {
      packageId: "android-app",
      packageName: "Mobile App Development — Android Application",
      packageLabel: "Android Application (Starting at ₹75,000)",
      startingPrice: "Starting at ₹75,000",
      whyItFits:
        "Ideal for delivering a dedicated Android app experience with full planning, UI/UX design, testing, debugging, and Google Play Store submission assistance.",
      relevantFeatures: [
        "Business Requirement Analysis",
        "Custom Mobile UI/UX Design",
        "Application Development",
        "Backend & API Integration as Required",
        "Device Compatibility Testing",
        "Google Play Store Submission",
      ],
      budgetAdvisory,
      summaryText: buildSummary("Android Application"),
    }
  }

  // 3. Advanced Website (E-Commerce or complex web functionality — NEVER recommend Essential/Professional)
  if (
    solution === "E-Commerce Website" ||
    business === "E-Commerce" ||
    hasComplexWebFeature
  ) {
    const budgetAdvisory =
      budgetCap !== null && budgetCap < 21999
        ? `The functionality you selected (such as e-commerce, online payments, authentication, custom dashboards, or advanced animations) requires our Advanced Website architecture starting at ₹21,999, which is above your selected "${budget}" budget. Let's discuss which features to prioritize in Phase 1.`
        : undefined

    const matchedFeatures = [
      "Custom Website Architecture",
      "Premium UI/UX & Interactive Design",
      ...(features.includes("Advanced Animations")
        ? ["GSAP Animations & Micro-interactions", "Advanced Scroll Effects"]
        : []),
      ...(solution === "E-Commerce Website" ||
      features.includes("Product Management")
        ? [
            "E-Commerce Functionality",
            "Product & Inventory Management",
            "Shopping Cart & Checkout",
          ]
        : []),
      ...(features.includes("Online Payments")
        ? ["Payment Gateway Integration"]
        : []),
      ...(features.includes("Customer Login")
        ? ["Customer Login & Authentication"]
        : []),
      ...(features.includes("Admin Dashboard")
        ? ["Custom Admin Dashboard", "Database & Backend Integration"]
        : []),
      "Technical SEO Setup",
    ]

    return {
      packageId: "advanced",
      packageName: "Advanced Website",
      packageLabel: "Advanced Website (Starting at ₹21,999)",
      startingPrice: "Starting at ₹21,999",
      whyItFits:
        "Your requirements go beyond a standard informational site and call for custom architecture, interactive workflows, backend integrations, or e-commerce capabilities.",
      relevantFeatures: Array.from(new Set(matchedFeatures)).slice(0, 6),
      budgetAdvisory,
      summaryText: buildSummary("Advanced Website"),
    }
  }

  // 4. Professional Website (custom premium design or larger business organizations)
  if (
    hasCustomDesign ||
    business === "Established Company" ||
    business === "Startup" ||
    business === "Educational Institution" ||
    business === "Healthcare" ||
    (budgetCap !== null && budgetCap >= 15000 && !features.includes("Standard Business Pages"))
  ) {
    const budgetAdvisory =
      budgetCap !== null && budgetCap < 14999
        ? `A fully custom-designed website tailored for your brand starts at ₹14,999 under our Professional package, slightly above the "${budget}" range. We can review your page count and design priorities in a quick consultation.`
        : undefined

    return {
      packageId: "professional",
      packageName: "Professional Website",
      packageLabel: "Professional Website (Starting at ₹14,999)",
      startingPrice: "Starting at ₹14,999",
      whyItFits:
        "Designed for growing organizations that need 10+ fully custom-designed pages, refined UI/UX, strong brand typography, smooth transitions, and complete on-page SEO.",
      relevantFeatures: [
        "10+ Website Pages",
        "Fully Custom-Designed Pages",
        "Premium UI/UX Design",
        "React.js / Next.js Development",
        "On-Page SEO Setup",
        "Google Analytics & Lead Generation Forms",
      ],
      budgetAdvisory,
      summaryText: buildSummary("Professional Website"),
    }
  }

  // 5. Essential Website (Standard business presence)
  return {
    packageId: "essential",
    packageName: "Essential Website",
    packageLabel: "Essential Website (₹9,999)",
    startingPrice: "₹9,999",
    whyItFits:
      "A clean, dependable foundation to introduce your business online with 5–7 responsive pages, modern React.js technology, WhatsApp integration, and complimentary hosting for 1 year.",
    relevantFeatures: [
      "5–7 Website Pages",
      "Premium Technology — React.js",
      "Mobile & Tablet Responsive Design",
      "Complimentary Hosting for 1 Year",
      "WhatsApp & Google Maps Integration",
      "Basic SEO Setup & SSL Certificate",
    ],
    summaryText: buildSummary("Essential Website"),
  }
}
