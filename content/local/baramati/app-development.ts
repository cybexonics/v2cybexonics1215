import { spaProject } from "@/content/spa-project"
import type { LocalPageContent } from "./types"

export const appDevelopmentContent: LocalPageContent = {
  slug: "app-development-company-baramati",
  breadcrumbLabel: "App Development Company in Baramati",
  meta: {
    title: "App Development Company in Baramati | Cybexonics",
    description:
      "Android and iOS app development company in Baramati. We design, build and publish business apps on the Play Store and App Store. Get a quote in 24 hours.",
  },
  serviceSchema: {
    name: "App Development Company in Baramati",
    description:
      "End-to-end Android and iOS mobile app development in Baramati including UI/UX design, admin panel, Play Store and App Store publishing, and post-launch support.",
  },
  hero: {
    eyebrow: "Android & iOS Apps · Baramati",
    h1: "App Development Company in Baramati",
    whatsappLabel: "Discuss Your App on WhatsApp",
    whatsappPrefill:
      "Hi Cybexonics, I'd like to discuss building a mobile app in Baramati.",
    secondaryLabel: "See our work",
    secondaryHref: "/portfolio",
    trustRow: [
      "Baramati-based team",
      "Android and iOS",
      "Play Store publishing",
      "GST invoice",
    ],
  },
  answerBlock:
    "Cybexonics is a mobile app development company in Baramati that designs, builds and publishes Android and iOS apps for businesses. We handle the whole journey: planning, design, development, admin panel, Play Store or App Store publishing and later updates. You get a clear quote within 24 hours and one team from idea to launch.",
  sections: [
    {
      id: "apps-we-build",
      type: "icon-grid",
      eyebrow: "Capabilities",
      heading: "Apps we build",
      columns: 3,
      items: [
        {
          icon: "smartphone",
          title: "Business and booking apps",
          description: "Appointments, memberships and customer accounts.",
        },
        {
          icon: "utensils",
          title: "Order and delivery apps",
          description:
            "Menus, orders, payments and tracking for shops and kitchens.",
        },
        {
          icon: "graduation-cap",
          title: "School and coaching apps",
          description:
            "Classes, notes, attendance, fee reminders and notices.",
        },
        {
          icon: "sprout",
          title: "Agri and supply apps",
          description:
            "Listings, enquiries and marketplace workflows for farmers and traders.",
        },
        {
          icon: "users",
          title: "Field staff and CRM apps",
          description: "Track visits, tasks and leads for your team.",
        },
        {
          icon: "rocket",
          title: "Startup and SaaS apps",
          description: "Your product as an app, with a scalable backend.",
        },
      ],
    },
    {
      id: "android-vs-ios",
      type: "comparison-two-col",
      eyebrow: "Platform Choice",
      heading: "Android, iOS or both?",
      columns: [
        {
          title: "Android first",
          badge: "Fastest Launch",
          description:
            "Best if most of your customers use Android, which is common across Baramati and Maharashtra.",
          points: [
            "Lower upfront development cost",
            "Faster launch on Google Play Store",
            "Easy to expand to iOS later",
          ],
        },
        {
          title: "Android + iOS together",
          badge: "Cross-Platform",
          description:
            "Best if you need to reach every customer or investor. We build with React Native so one codebase can serve both platforms.",
          points: [
            "Single React Native codebase for both stores",
            "Consistent UI across Android and iPhone",
            "Simultaneous Play Store and App Store release",
          ],
        },
      ],
      note: "Not sure? Tell us your customers and budget and we will recommend one.",
    },
    {
      id: "whats-included",
      type: "numbered-checklist",
      eyebrow: "End-to-End Scope",
      heading: "What is included",
      items: [
        "Requirement planning and feature list",
        "UI/UX design and clickable prototype",
        "App development",
        "Admin panel to manage your app content and users",
        "Testing on real devices",
        "Play Store / App Store publishing support",
        "Post-launch support and updates",
      ],
    },
  ],
  pricing: {
    variant: "banner",
    heading: "App development pricing",
    description:
      "Android applications start at ₹75,000, iOS applications start at ₹99,000, and combined Android + iOS solutions are custom-quoted based on features such as login, payments, maps, admin panel, and integrations.",
    ctaLabel: "Get App Quote on WhatsApp",
  },
  process: {
    heading: "How it works",
    steps: [
      {
        step: 1,
        title: "Share your idea",
        description: "A call or WhatsApp message is enough to start.",
      },
      {
        step: 2,
        title: "Plan and quote",
        description: "Features, screens, timeline and price in 24 hours.",
      },
      {
        step: 3,
        title: "Design and build",
        description: "You see progress at each milestone.",
      },
      {
        step: 4,
        title: "Launch and support",
        description:
          "We publish the app and stay on for fixes and updates.",
      },
    ],
  },
  caseStudies: {
    heading: "Proof",
    items: [
      {
        client: "Lifelongwellness",
        whatWeBuilt: "Wellness brand mobile app.",
        result: "Mobile app launch delivered smoothly and on schedule.",
      },
      {
        client: spaProject.title,
        whatWeBuilt: spaProject.description,
        href: spaProject.href,
        linkLabel: spaProject.action,
        isExternal: false,
      },
    ],
    footerLink: {
      label: "See all projects",
      href: "/portfolio",
    },
  },
  industries: {
    heading: "Industries",
    items: [
      "Retail and e-commerce",
      "Education and coaching",
      "Healthcare",
      "Agriculture",
      "Wellness and spa",
      "Logistics",
      "Manufacturing",
      "Startups",
    ],
  },
  areasServed: {
    heading: "Areas we serve",
    description:
      "We build mobile apps for businesses across Baramati, Indapur, Daund, Phaltan, Satara, Pune, India and the UK.",
    towns: ["Baramati", "Indapur", "Daund", "Phaltan", "Satara", "Pune"],
  },
  faqs: [
    {
      question: "How much does app development cost in Baramati?",
      answerSegments: [
        {
          text: "Android application development starts at ₹75,000, iOS application development starts at ₹99,000, and combined Android + iOS apps use custom pricing depending on screens, features, and backend integrations.",
        },
      ],
    },
    {
      question: "How long does it take to build an app?",
      answerSegments: [
        {
          text: "A simple app can take a few weeks, and a larger app with payments, maps or multiple user roles takes longer. We confirm the timeline in the quote.",
        },
      ],
    },
    {
      question: "Do you publish the app on the Play Store and App Store?",
      answerSegments: [
        {
          text: "Yes. We help with the developer account, store listing, screenshots and submission. Store fees for developer accounts are paid by you directly to Google and Apple.",
        },
      ],
    },
    {
      question: "Should I build Android first or Android and iOS together?",
      answerSegments: [
        {
          text: "If budget is limited, start with Android and add iOS once the app proves itself. If your customers or investors need both, we build for both together.",
        },
      ],
    },
    {
      question: "Will I get an admin panel?",
      answerSegments: [
        {
          text: "Yes. You get a panel to manage content, users, orders or bookings without touching code.",
        },
      ],
    },
    {
      question: "Who owns the app and its code?",
      answerSegments: [
        {
          text: "You do. Ownership and handover terms are written into the agreement.",
        },
      ],
    },
    {
      question: "Do you offer support after launch?",
      answerSegments: [
        {
          text: "Yes. We fix bugs, handle store updates and add features through a support plan.",
        },
      ],
    },
    {
      question: "Can you turn my existing website into an app?",
      answerSegments: [
        {
          text: "Yes. We can build an app that connects to your existing website, products and customers. See also our ",
        },
        {
          text: "website development company in Baramati",
          href: "/website-development-company-baramati",
        },
        { text: " page." },
      ],
    },
  ],
  relatedLinks: [
    {
      label: "Mobile app development for businesses and startups",
      href: "/app-development",
      description: "Compare platforms and plan an app for users across India or overseas.",
    },
    {
      label: "website development company in Baramati",
      href: "/website-development-company-baramati",
      description:
        "Fast, SEO-ready websites and web portals built with Next.js and React.",
    },
    {
      label: "SEO services in Baramati",
      href: "/seo-services-baramati",
      description:
        "Local SEO, Google Maps visibility and AI answer engine optimisation.",
    },
    {
      label: "website for small business in Baramati",
      href: "/website-for-small-business-baramati",
      description:
        "Mobile-first websites for shops, clinics, coaching classes and local businesses.",
    },
  ],
  finalCta: {
    heading: "Have an app idea? Let's plan it together.",
    buttonLabel: "Discuss Your App on WhatsApp",
  },
}
