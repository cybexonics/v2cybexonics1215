"use client"

import { useState } from "react"
import type { Category } from "@/content/case-studies"

export default function Filters({ categories, items }: {
  categories: readonly Category[]
  items: { href: string; categories: Category[]; card: React.ReactNode }[]
}) {
  const [selected, select] = useState<Category | null>(null)
  const visible = items.filter(item => !selected || item.categories.includes(selected))
  return <>
    <div role="group" aria-label="Filter case studies by service" className="flex flex-wrap gap-2">
      {[null, ...categories].map(c => <button key={c ?? "all"} type="button" aria-pressed={c === selected}
        onClick={() => select(c)}
        className="rounded-full border border-slate-300 px-4 py-3 text-sm font-semibold hover:border-red-700 focus-visible:outline-offset-4 focus-visible:outline-red-700 aria-pressed:border-red-700 aria-pressed:bg-red-700 aria-pressed:text-white">
        {c ?? "All Projects"}
      </button>)}
    </div>
    <p role="status" className="my-6 text-sm text-slate-600">{visible.length ?
      visible.length + (visible.length === 1 ? " project" : " projects") :
      "No published projects in this category yet. Choose All Projects to see the full collection."}</p>
    <ul className="grid gap-7 md:grid-cols-2">{visible.map(item => <li key={item.href}>{item.card}</li>)}</ul>
  </>
}
