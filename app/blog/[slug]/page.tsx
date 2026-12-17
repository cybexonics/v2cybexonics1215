import StudyLinks from "@/components/study-links"
import { studies } from "@/content/case-studies"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { getPostBySlug, getAllPosts, getRelatedPosts } from "@/lib/blog"
import { compileMDX } from "next-mdx-remote/rsc"
import Link from "next/link"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import SchemaMarkup from "@/components/SchemaMarkup"
import BlogShareBar from "@/components/BlogShareBar"
import DemoEmbed from "@/components/DemoEmbed"
import ComparisonTable from "@/components/ComparisonTable"
import SpaComparisonTable from "@/components/SpaComparisonTable"
import remarkGfm from "remark-gfm"

type Props = {
  params: { slug: string }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPostBySlug(params.slug)
  if (!post) return {}

  const study = studies.find(s => s.href === "/blog/" + post.slug)
  const image = study?.image ?? "/og-image.jpg"
  const rawTitle = post.meta_title || post.title
  const title = rawTitle.replace(/\s*\|\s*Cybexonics\s*$/i, "").trim()
  const description = post.meta_description || post.description

  return {
    title,
    description,
    robots: { index: true, follow: true },
    alternates: {
      canonical: `https://www.cybexonics.com/blog/${post.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `/blog/${post.slug}`,
      type: "article",
      locale: "en_IN", modifiedTime: study?.modified,
      publishedTime: post.date,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: study?.alt ?? post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  }
}

export async function generateStaticParams() {
  const posts = getAllPosts()
  return posts.map((post) => ({ slug: post.slug }))
}

export default async function BlogPostPage({ params }: Props) {
  const post = getPostBySlug(params.slug)
  if (!post) notFound()

  const { content } = await compileMDX({
    source: post.content,
    components: {
      h1: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4" {...props} />
      ),
      DemoEmbed,
      ComparisonTable,
      SpaComparisonTable,
      table: ({ children, ...props }: React.HTMLAttributes<HTMLTableElement>) => (
        <div className="my-8 rounded-2xl border border-[#D4AF37]/30 shadow-md bg-white overflow-hidden not-prose">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[640px] text-sm" {...props}>
              {children}
            </table>
          </div>
        </div>
      ),
      thead: ({ children, ...props }: React.HTMLAttributes<HTMLTableSectionElement>) => (
        <thead className="bg-[#0B132B] text-white" {...props}>
          {children}
        </thead>
      ),
      tbody: ({ children, ...props }: React.HTMLAttributes<HTMLTableSectionElement>) => (
        <tbody className="divide-y divide-gray-100" {...props}>
          {children}
        </tbody>
      ),
      tr: ({ children, ...props }: React.HTMLAttributes<HTMLTableRowElement>) => (
        <tr className="even:bg-slate-50/70 odd:bg-white hover:bg-amber-50/30 transition-colors" {...props}>
          {children}
        </tr>
      ),
      th: ({ children, ...props }: React.ThHTMLAttributes<HTMLTableCellElement>) => (
        <th className="px-4 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-200 border-b border-gray-700" {...props}>
          {children}
        </th>
      ),
      td: ({ children, ...props }: React.TdHTMLAttributes<HTMLTableCellElement>) => (
        <td className="px-4 py-3.5 text-slate-600" {...props}>
          {children}
        </td>
      ),
    },
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm],
      },
    },
  })

  const relatedPosts = getRelatedPosts(post.slug, post.tags)

  const study = studies.find(s => s.href === "/blog/" + post.slug)
  const org = { "@id": "https://www.cybexonics.com/#organization" }
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.meta_description || post.description,
    datePublished: post.date,
    dateModified: study?.modified,
    inLanguage: "en-IN",
    image: study && "https://www.cybexonics.com" + study.image,
    url: "https://www.cybexonics.com/blog/" + post.slug,
    author: study ? org : {
      "@type": "Organization",
      name: post.author || "Cybexonics",
    },
    publisher: study ? org : {
      "@type": "Organization",
      name: "Cybexonics",
      logo: "https://www.cybexonics.com/logo.png",
    },
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.cybexonics.com" },
      { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.cybexonics.com/blog" },
      { "@type": "ListItem", position: 3, name: post.title, item: `https://www.cybexonics.com/blog/${post.slug}` },
    ],
  }

  // Extract FAQs if present in content for Google FAQ Rich Snippets
  const faqList: { question: string; answer: string }[] = []
  const faqSection = post.content.split(/##\s+Frequently Asked Questions/i)[1]
  if (faqSection) {
    const nextH2 = faqSection.split(/\n##\s+/)[0]
    const qaRegex = /###\s+([^\n]+)\n+([\s\S]*?)(?=(?:\n###\s+)|$)/g
    let match
    while ((match = qaRegex.exec(nextH2)) !== null) {
      const q = match[1].trim()
      const a = match[2].trim().replace(/\n+/g, " ")
      if (q && a) {
        faqList.push({ question: q, answer: a })
      }
    }
  }

  const faqSchema =
    faqList.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqList.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null

  const softwareSchema =
    post.slug === "spa-management-software-uk"
      ? {
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "Cybexonics Spa OS",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web, Android",
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "GBP",
            description: "Free live demo with up to 5 customer records",
          },
          url: "https://cybexonics-spa-os-demo.vercel.app/",
          author: {
            "@type": "Organization",
            name: "Cybexonics IT Consultants Pvt. Ltd.",
            url: "https://www.cybexonics.com",
          },
        }
      : null

  const pageSchemas = [
    articleSchema,
    breadcrumbSchema,
    ...(faqSchema ? [faqSchema] : []),
    ...(softwareSchema ? [softwareSchema] : []),
  ]

  return (
    <div className="min-h-screen bg-white">
      <SchemaMarkup schema={pageSchemas} />
      <Navigation />

      {/* Hero */}
      <section className="pt-20 pb-12 px-4 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-3xl mx-auto">

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">
            <Link href="/" className="hover:text-red-500">Home</Link>
            <span>→</span>
            <Link href="/blog" className="hover:text-red-500">Blog</Link>
            <span>→</span>
            <span className="text-gray-600 line-clamp-1">{post.title}</span>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-3 py-1 bg-red-50 text-red-600 rounded-full font-medium"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Title */}
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            {post.title}
          </h1>

          {/* Meta */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm text-gray-500 pb-6 border-b border-gray-100">
            <div className="flex flex-wrap items-center gap-4">
              <span>✍️ {post.author}</span>
              <span>📅 {new Date(post.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</span>
              <span>⏱ {post.readTime}</span>
            </div>

            {/* Quick Share at top */}
            <BlogShareBar
              slug={post.slug}
              title={post.title}
              description={post.description}
              variant="inline"
            />
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="prose prose-lg max-w-none
            prose-headings:font-bold prose-headings:text-gray-900
            prose-h1:text-4xl prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4
            prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3
            prose-p:text-gray-600 prose-p:leading-relaxed prose-p:mb-4
            prose-a:text-red-500 prose-a:no-underline hover:prose-a:text-red-600
            prose-strong:text-gray-900
            prose-ul:text-gray-600 prose-li:mb-1
            prose-table:border prose-table:border-gray-200
            prose-th:bg-gray-50 prose-th:p-3 prose-th:text-left
            prose-td:p-3 prose-td:border prose-td:border-gray-100
            prose-code:bg-gray-100 prose-code:px-1 prose-code:rounded
            prose-blockquote:border-l-4 prose-blockquote:border-red-500 prose-blockquote:pl-4 prose-blockquote:italic prose-blockquote:text-gray-500
          ">
            {content}
          </div>

          {/* Dedicated Rich Quick Share Bar at bottom of article */}
          <BlogShareBar
            slug={post.slug}
            title={post.title}
            description={post.description}
            variant="bottom"
          />
        </div>
      </section>

      {study ? <StudyLinks current={study.href} /> :
        post.slug.includes("web-development") || post.slug.startsWith("nextjs-") ? <StudyLinks category="Website Development" /> :
        post.slug.startsWith("seo-") ? <StudyLinks category="SEO, AEO and GEO" /> :
        post.slug === "spa-management-software-uk" ? <StudyLinks category="App Development" /> : null}

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="py-12 px-4 bg-gray-50">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedPosts.map((related) => (
                <Link
                  key={related.slug}
                  href={`/blog/${related.slug}`}
                  className="group block bg-white border border-gray-100 rounded-xl p-5 hover:shadow-md transition-all duration-200"
                >
                  <div className="text-xs text-red-500 font-medium mb-2">{related.readTime}</div>
                  <h3 className="font-bold text-gray-900 group-hover:text-red-500 transition-colors duration-200 leading-snug">
                    {related.title}
                  </h3>
                  <div className="mt-3 text-sm text-red-500 font-medium">
                    Read Article →
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-16 px-4 bg-gray-950">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Need Help With Your Project?
          </h2>
          <p className="text-gray-400 mb-8">
            {study ? "Tell us how your team prepares a quotation today." : "Get a custom quote from our team in Baramati, Pune — we respond within 4 business hours."}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={study ? "/contact" : "/india#quote"}
              className="bg-red-500 hover:bg-red-600 text-white px-8 py-4 rounded-full font-semibold transition-all duration-200"
            >
              Get Free Quote — India
            </Link>
            <Link
              href={study ? "/uk?service=web-development#quote" : "/uk"}
              className="border border-white/20 hover:border-white/50 text-white px-8 py-4 rounded-full font-semibold transition-all duration-200"
            >
              🇬🇧 UK Services
            </Link>
          </div>
        </div>
      </section>

      {/* Floating quick-share button accessible throughout reading */}
      <BlogShareBar
        slug={post.slug}
        title={post.title}
        description={post.description}
        variant="floating"
      />

      <Footer />
    </div>
  )
}