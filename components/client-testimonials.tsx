"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { motion, useReducedMotion } from "framer-motion"
import { ExternalLink, Star } from "lucide-react"
import { reviewLinks, testimonials, type ClientTestimonial } from "@/content/testimonials"
import { trackEvent } from "@/lib/analytics"

function GoogleIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" className="h-5 w-5 shrink-0">
      <path fill="#FFC107" d="M43.611 20H42V20H24v8h11.303C33.654 32.657 29.223 36 24 36c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-4Z" />
      <path fill="#FF3D00" d="m6.306 14.691 6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691Z" />
      <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.93 11.93 0 0 1 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44Z" />
      <path fill="#1976D2" d="M43.611 20H24v8h11.303a12.04 12.04 0 0 1-4.087 5.571l6.19 5.238C36.969 39.205 44 34 44 24c0-1.341-.138-2.65-.389-4Z" />
    </svg>
  )
}

function ReviewCard({ item }: { item: ClientTestimonial }) {
  const quote = useRef<HTMLQuoteElement>(null)
  const [expanded, setExpanded] = useState(false)
  const [long, setLong] = useState(false)
  useEffect(() => {
    const node = quote.current
    if (!node || expanded) return
    const observer = new ResizeObserver(() => setLong(node.scrollHeight > node.clientHeight + 1))
    observer.observe(node)
    return () => observer.disconnect()
  }, [expanded])

  const source = <><GoogleIcon /> Google Reviews</>
  return (
    <figure className="flex min-w-0 snap-start flex-col rounded-3xl border border-gray-200 bg-white p-6 shadow-md shadow-gray-200/50 hover:border-red-200 motion-safe:transition motion-safe:duration-300 motion-safe:hover:-translate-y-1 lg:p-7">
      <figcaption className="flex items-center gap-3">
        {item.clientPhoto ? (
          <Image src={item.clientPhoto} alt="" width={48} height={48} className="h-12 w-12 rounded-full object-cover" />
        ) : (
          <span aria-hidden="true" style={{ backgroundColor: item.avatarColor }} className="grid h-12 w-12 shrink-0 place-items-center rounded-full text-xl font-medium text-white">
            {item.clientName[0].toUpperCase()}
          </span>
        )}
        <div>
          <p className="font-semibold text-gray-900">{item.clientName}</p>
          {item.rating?.verified && (
            <div className="mt-1 flex gap-0.5 text-amber-400">
              <span className="sr-only">{item.rating.stars} out of 5 stars</span>
              {Array.from({ length: item.rating.stars }, (_, i) => (
                <Star key={i} aria-hidden="true" size={17} fill="currentColor" />
              ))}
            </div>
          )}
        </div>
      </figcaption>
      <blockquote ref={quote} id={item.id} className={`mt-5 text-left leading-7 text-gray-700 ${expanded ? "" : "line-clamp-6"}`}>
        {item.text}
      </blockquote>
      {long && (
        <button type="button" aria-expanded={expanded} aria-controls={item.id}
          className="mt-2 self-start relative after:absolute after:inset-x-0 after:-inset-y-3 text-sm font-semibold text-red-600 hover:underline"
          onClick={() => {
            if (!expanded) trackEvent("testimonial_expanded", item.id)
            setExpanded(!expanded)
          }}>
          {expanded ? "Show less" : "Read more"}
        </button>
      )}
      <div className="mt-auto pt-6 text-sm font-medium text-gray-600">
        {item.reviewUrl ? (
          <a className="inline-flex items-center gap-2 hover:underline" href={item.reviewUrl} target="_blank" rel="noopener noreferrer"
            onClick={() => trackEvent("google_reviews_clicked", item.id)}>{source}</a>
        ) : <span className="flex items-center gap-2">{source}</span>}
      </div>
    </figure>
  )
}

export default function ClientTestimonials({ items = testimonials }: { items?: readonly ClientTestimonial[] }) {
  const approved = items.filter((item) => item.approved)
  const reduced = useReducedMotion()
  const row = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [positions, setPositions] = useState(0)
  useEffect(() => {
    const node = row.current
    if (!node) return
    const update = () => {
      const step = node.children[1]?.getBoundingClientRect().left - node.children[0].getBoundingClientRect().left
      if (!step) return
      setPositions(1 + Math.round((node.scrollWidth - node.clientWidth) / step))
      setActive(Math.round(node.scrollLeft / step))
    }
    const observer = new ResizeObserver(update)
    observer.observe(node)
    node.addEventListener("scroll", update)
    return () => {
      observer.disconnect()
      node.removeEventListener("scroll", update)
    }
  }, [approved.length])
  if (!approved.length) return null

  return (
    <section id="client-testimonials" aria-labelledby="testimonials-heading" className="bg-white px-4 py-20 [contain:paint]">
      <motion.div className="mx-auto max-w-7xl" initial={reduced ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
        <div className="mb-7 text-center">
          <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-red-600">CLIENT TESTIMONIALS</p>
          <h2 id="testimonials-heading" className="text-3xl font-bold text-gray-900 md:text-5xl">
            What Our <span className="text-red-600">Clients Say</span>
          </h2>
          <p className="mt-4 text-lg text-gray-600">Real experiences from businesses that trust CYBEXONICS with their digital growth.</p>
        </div>
        <div ref={row} className="grid auto-cols-[100%] grid-flow-col snap-x snap-mandatory gap-6 overflow-x-auto py-4 [scrollbar-width:none] md:auto-cols-[calc(50%_-_12px)] lg:auto-cols-[calc((100%_-_48px)/3)] [&::-webkit-scrollbar]:hidden">
          {approved.map(item => <ReviewCard key={item.id} item={item} />)}
        </div>
        {positions > 1 && (
          <div className="flex justify-center">
            {Array.from({ length: positions }, (_, i) => (
              <button key={i} type="button" aria-label={`Show reviews starting at review ${i + 1}`}
                aria-current={active === i ? "true" : undefined} className="grid h-11 w-11 place-items-center"
                onClick={() => row.current?.children[i].scrollIntoView({ inline: "start", block: "nearest", behavior: reduced ? "auto" : "smooth" })}>
                <span className={`h-2 rounded-full ${active === i ? "w-5 bg-red-600" : "w-2 bg-gray-300"}`} />
              </button>
            ))}
          </div>
        )}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
          <a href={reviewLinks.googleMapsUrl} target="_blank" rel="noopener noreferrer"
            onClick={() => trackEvent("google_reviews_clicked")}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-red-600 px-5 py-4 text-sm font-medium text-white shadow-lg hover:bg-red-700 hover:shadow-xl motion-safe:transition motion-safe:duration-300 motion-safe:hover:scale-105 sm:px-8 sm:text-lg">
            <span className="rounded-full bg-white p-1"><GoogleIcon /></span>
            View All Reviews on Google
            <ExternalLink aria-hidden="true" size={18} />
          </a>
          {reviewLinks.googleReviewRequestUrl && (
            <a href={reviewLinks.googleReviewRequestUrl} target="_blank" rel="noopener noreferrer"
              className="rounded-full border border-red-500 px-6 py-4 font-medium text-red-600"
              onClick={() => trackEvent("google_write_review_clicked")}>Write a Review</a>
          )}
        </div>
      </motion.div>
    </section>
  )
}
