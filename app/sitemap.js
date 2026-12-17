import { SITE_URL, buildAlternates } from "@/lib/seo"
import { services } from "@/lib/uk-services"
import { studies, records, lastChange } from "@/content/case-studies"
import { getAllPosts } from "@/lib/blog"

export default function sitemap() {
    const posts = getAllPosts()

    const site = SITE_URL
    // All current static pages received their canonical metadata on this Git revision date.
    // Set lastModified on an individual entry when its content next changes.
    const metadataRevision = "2026-12-17"
    const reserved = new Set(records.map(s => s.href))
    const blogUrls = posts.filter(post => !reserved.has("/blog/" + post.slug)).map(post => ({
        url: site + "/blog/" + post.slug,
        lastModified: post.modified,
        changeFrequency: "monthly",
        priority: 0.7,
    }))

    const urls = [{ url: SITE_URL + "/privacy-policy" }, {
            url: site + "/",
            changeFrequency: "daily",
            priority: 1,
        },
        {
            url: site + "/about",
            changeFrequency: "monthly",
            priority: 0.8,
        },
        {
            url: site + "/services",
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: site + "/portfolio",
            changeFrequency: "monthly",
            priority: 0.8,
        },
        {
            url: site + "/pricing",
            changeFrequency: "monthly",
            priority: 0.7,
        },
        {
            url: site + "/careers",
            changeFrequency: "monthly",
            priority: 0.6,
        },
        {
            url: site + "/india",
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: site + "/uk",
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: site + "/website-development-company-baramati",
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: site + "/app-development-company-baramati",
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: site + "/seo-services-baramati",
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: site + "/website-for-small-business-baramati",
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: site + "/contact",
            changeFrequency: "monthly",
            priority: 0.7,
        },
        {
            url: site + "/blog",
            changeFrequency: "weekly",
            priority: 0.8,
        },
        ...services.map(({ slug }) => ({ url: site + "/uk/" + slug, changeFrequency: "monthly", priority: 0.8 })),
        { url: site + "/custom-software-development", changeFrequency: "monthly", priority: 0.9 },
        { url: site + "/app-development", changeFrequency: "monthly", priority: 0.9 },
        { url: site + "/case-studies", lastModified: lastChange },
        ...studies.map(s => ({ url: site + s.href, lastModified: s.modified })),
        ...blogUrls,
    ]
    return Array.from(new Map(urls.map(entry => {
        const { canonical, languages } = buildAlternates(entry.url)
        return [canonical, { lastModified: metadataRevision, ...entry, url: canonical, alternates: languages ? { languages } : undefined }]
    })).values())
}