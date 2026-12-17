import { records } from "@/content/case-studies"
import fs from "fs"
import path from "path"
import matter from "gray-matter"

function isPublicPost(slug: string) {
  return !records.some(s => s.href === "/blog/" + slug && s.status !== "published")
}

const postsDirectory = path.join(process.cwd(), "content/blog")

export type Post = {
  slug: string
  title: string
  description: string
  date: string
  modified: string
  tags: string[]
  author: string
  readTime: string
  content: string
  meta_title?: string
  meta_description?: string
  category?: string
  cover_image_alt?: string
}

export function getAllPosts(): Post[] {
  // Return empty array if folder doesn't exist yet
  if (!fs.existsSync(postsDirectory)) {
    return []
  }

  const fileNames = fs.readdirSync(postsDirectory)

  const posts = fileNames
    .filter((fileName) => fileName.endsWith(".mdx") && isPublicPost(fileName.slice(0, -4)))
    .map((fileName) => {
      const slug = fileName.replace(/\.mdx$/, "")
      const fullPath = path.join(postsDirectory, fileName)
      const fileContents = fs.readFileSync(fullPath, "utf8")
      const { data, content } = matter(fileContents)

      if (data.draft || data.status === "draft" || data.private) return null
      return {
        slug,
        title: data.title || "",
        description: data.description || data.meta_description || "",
        date: data.date,
        modified: data.modified || data.date,
        tags: data.tags || [],
        author: data.author || "Cybexonics Team",
        readTime: data.readTime || "5 min read",
        meta_title: data.meta_title || data.title || "",
        meta_description: data.meta_description || data.description || "",
        category: data.category || "SEO",
        cover_image_alt: data.cover_image_alt || "",
        content,
      }
    })

    .filter((post): post is NonNullable<typeof post> => post !== null)

  // Sort by date — newest first
  return posts.sort((a, b) =>
    new Date(b.date).getTime() - new Date(a.date).getTime()
  )
}

export function getPostBySlug(slug: string): Post | null {
  if (!isPublicPost(slug)) return null
  try {
    const fullPath = path.join(postsDirectory, `${slug}.mdx`)
    const fileContents = fs.readFileSync(fullPath, "utf8")
    const { data, content } = matter(fileContents)

    if (data.draft || data.status === "draft" || data.private) return null
    return {
      slug,
      title: data.title || "",
      description: data.description || data.meta_description || "",
      date: data.date,
      modified: data.modified || data.date,
      tags: data.tags || [],
      author: data.author || "Cybexonics Team",
      readTime: data.readTime || "5 min read",
      meta_title: data.meta_title || data.title || "",
      meta_description: data.meta_description || data.description || "",
      category: data.category || "SEO",
      cover_image_alt: data.cover_image_alt || "",
      content,
    }
  } catch {
    return null
  }
}

export function getRelatedPosts(currentSlug: string, tags: string[]): Post[] {
  const allPosts = getAllPosts()

  return allPosts
    .filter(
      (post) =>
        post.slug !== currentSlug &&
        post.tags.some((tag) => tags.includes(tag))
    )
    .slice(0, 2)
}