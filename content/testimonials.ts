export const reviewLinks = {
  googleMapsUrl: "https://maps.app.goo.gl/LhYEwbKGZFdrwuwr5",
  googleReviewRequestUrl: "",
}

export interface ClientTestimonial {
  id: `review-${number}`
  approved: boolean
  clientName: string
  avatarColor: string
  clientPhoto?: string
  reviewUrl?: string
  designation?: string
  company?: string
  companyLogo?: string
  service?: string
  text: string
  rating?: { verified: true; stars: 1 | 2 | 3 | 4 | 5 }
}

export const testimonials: readonly ClientTestimonial[] = [
  {
    id: "review-01",
    approved: true,
    clientName: "amol abhangrao",
    avatarColor: "#2563eb",
    rating: { verified: true, stars: 5 },
    text: "Working with this team has been incredible. They bring a genuinely personal touch to every single activity, and someone is available at any time to offer quick, effective solutions whenever we need them. They have deep expertise in website management, SEO, AEO, and blog creation. What impresses us most is their constant focus on what needs to be updated on our side to keep us ahead. Truly a trusted partner",
  },
  {
    id: "review-02",
    approved: true,
    clientName: "MEK",
    avatarColor: "#475569",
    rating: { verified: true, stars: 5 },
    text: "Working with this team has been an absolute game-changer for our online presence! From the very beginning, they took the time to understand our brand, our vision, and our goals.",
  },
  {
    id: "review-03",
    approved: true,
    clientName: "Suraj Kumbhar",
    avatarColor: "#b91c1c",
    rating: { verified: true, stars: 5 },
    text: "I have designed the website of my business from cybexonics. It's a very good service provided by them and the website is created as per requirement at an affordable price. Highly recommended for any IT related work.",
  },
]
