import { services } from "@/lib/uk-services"
import { spaProject } from "@/content/spa-project"
import { getAllPosts } from "@/lib/blog"

export default function sitemap() {
    const posts = getAllPosts()

    const blogUrls = posts.map((post) => {
        const lastMod = post.date && !isNaN(new Date(post.date).getTime()) ? new Date(post.date) : new Date()
        return {
            url: `https://www.cybexonics.com/blog/${post.slug}`,
            lastModified: lastMod,
            changeFrequency: "monthly",
            priority: 0.7,
        }
    })

    return [{
            url: "https://www.cybexonics.com",
            lastModified: new Date(),
            changeFrequency: "daily",
            priority: 1,
        },
        {
            url: "https://www.cybexonics.com/about",
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.8,
        },
        {
            url: "https://www.cybexonics.com/services",
            lastModified: new Date(),
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: "https://www.cybexonics.com/portfolio",
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.8,
        },
        {
            url: "https://www.cybexonics.com/pricing",
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.7,
        },
        {
            url: "https://www.cybexonics.com/careers",
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.6,
        },
        {
            url: "https://www.cybexonics.com/india",
            lastModified: new Date(),
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: "https://www.cybexonics.com/uk",
            lastModified: new Date(),
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: "https://www.cybexonics.com/website-development-company-baramati",
            lastModified: new Date(),
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: "https://www.cybexonics.com/app-development-company-baramati",
            lastModified: new Date(),
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: "https://www.cybexonics.com/seo-services-baramati",
            lastModified: new Date(),
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: "https://www.cybexonics.com/website-for-small-business-baramati",
            lastModified: new Date(),
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: "https://www.cybexonics.com/contact",
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.7,
        },
        {
            url: "https://www.cybexonics.com/blog",
            lastModified: new Date(),
            changeFrequency: "weekly",
            priority: 0.8,
        },
        ...services.map(({ slug }) => ({ url: "https://www.cybexonics.com/uk/" + slug, changeFrequency: "monthly", priority: 0.8 })),
        { url: "https://www.cybexonics.com/custom-software-development", changeFrequency: "monthly", priority: 0.9 },
        { url: "https://www.cybexonics.com/app-development", changeFrequency: "monthly", priority: 0.9 },
        { url: `https://www.cybexonics.com${spaProject.href}`, changeFrequency: "monthly", priority: 0.8 },
        ...blogUrls,
    ]
}