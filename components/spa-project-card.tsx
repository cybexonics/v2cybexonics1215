import { isPublishedStudy } from "@/content/case-studies"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { spaProject as project } from "@/content/spa-project"

export default function SpaProjectCard({ horizontal = false }: { horizontal?: boolean }) {
  if (!isPublishedStudy(project.href)) return null
  return (
    <Link data-study="project" href={project.href} className={`group flex overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-lg ${horizontal ? "mx-auto max-w-5xl flex-col md:flex-row" : "flex-col"}`}>
      <div className={`flex items-center bg-[#102d29] ${horizontal ? "md:w-2/5" : ""}`}>
        <Image src={project.image} width={1200} height={630} alt="" className="w-full" />
      </div>
      <div className="flex flex-1 flex-col justify-center p-6 sm:p-8">
        <span className="text-xs font-semibold uppercase tracking-widest text-red-700">Custom software · Android + web</span>
        <h2 className="mt-3 text-2xl font-bold tracking-tight text-gray-900">{project.title}</h2>
        <p className="mt-3 leading-7 text-gray-600">{project.description}</p>
        <span className="mt-5 inline-flex items-center gap-2 font-semibold text-red-600 group-hover:underline">
          {project.action} <ArrowRight size={18} aria-hidden="true" />
        </span>
      </div>
    </Link>
  )
}
