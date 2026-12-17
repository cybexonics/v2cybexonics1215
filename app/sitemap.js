import { SITE_URL } from "@/lib/seo"
import { services } from "@/lib/uk-services"
import { studies, records, lastChange } from "@/content/case-studies"
import { getAllPosts } from "@/lib/blog"

export default function sitemap() {
    const posts = getAllPosts()

    const site = "https://www.cybexonics.com"
    const reserved = new Set(records.map(s => s.href))
    const blogUrls = posts.filter(post => !reserved.has("/blog/" + post.slug)).map(post => ({
        url: site + "/blog/" + post.slug,
        lastModified: Number.isFinite(Date.parse(post.date)) ? post.date : undefined,
        changeFrequency: "monthly",
        priority: 0.7,
    }))

    const urls = [{ url: SITE_URL + "/privacy-policy" }, {
            url: "https://www.cybexonics.com",
            changeFrequency: "daily",
            priority: 1,
        },
        {
            url: "https://www.cybexonics.com/about",
            changeFrequency: "monthly",
            priority: 0.8,
        },
        {
            url: "https://www.cybexonics.com/services",
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: "https://www.cybexonics.com/portfolio",
            changeFrequency: "monthly",
            priority: 0.8,
        },
        {
            url: "https://www.cybexonics.com/pricing",
            changeFrequency: "monthly",
            priority: 0.7,
        },
        {
            url: "https://www.cybexonics.com/careers",
            changeFrequency: "monthly",
            priority: 0.6,
        },
        {
            url: "https://www.cybexonics.com/india",
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: "https://www.cybexonics.com/uk",
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: "https://www.cybexonics.com/website-development-company-baramati",
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: "https://www.cybexonics.com/app-development-company-baramati",
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: "https://www.cybexonics.com/seo-services-baramati",
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: "https://www.cybexonics.com/website-for-small-business-baramati",
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: "https://www.cybexonics.com/contact",
            changeFrequency: "monthly",
            priority: 0.7,
        },
        {
            url: "https://www.cybexonics.com/blog",
            changeFrequency: "weekly",
            priority: 0.8,
        },
        ...services.map(({ slug }) => ({ url: "https://www.cybexonics.com/uk/" + slug, changeFrequency: "monthly", priority: 0.8 })),
        { url: "https://www.cybexonics.com/custom-software-development", changeFrequency: "monthly", priority: 0.9 },
        { url: "https://www.cybexonics.com/app-development", changeFrequency: "monthly", priority: 0.9 },
        { url: site + "/case-studies", lastModified: lastChange },
        ...studies.map(s => ({ url: site + s.href, lastModified: s.modified })),
        ...blogUrls,
    ]
    return Array.from(new Map(urls.map(entry => [entry.url, entry])).values())
}