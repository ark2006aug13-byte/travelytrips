import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"

type HeaderProps = {
  title: ReactNode
  caption?: ReactNode
  photo: string
  children?: ReactNode
}

export default function TravelHeader({ title, caption, photo, children }: HeaderProps) {
  return (
    <section className="relative isolate overflow-hidden rounded-3xl bg-blue-950 px-5 py-7 sm:px-10 sm:py-12 text-white shadow-sm">
      <Image src={`https://images.unsplash.com/photo-${photo}?auto=format&fit=crop&w=1600&q=82`}
        alt="" fill unoptimized loading="eager" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-slate-950/90 via-slate-950/65 to-slate-900/40 sm:to-slate-900/10" />
      <div className="max-w-xl">
        <h1 className="font-sans text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl text-balance">{title}</h1>
        {caption && <p className="mt-2 text-sm sm:text-base text-white/95 text-pretty">{caption}</p>}
        {children}
      </div>
    </section>
  )
}

export function PolicyNav({ current }: { current: string }) {
  return (
    <nav aria-label="Policies" className="relative mx-2 sm:mx-8 -mt-4 mb-5 grid grid-cols-3 rounded-2xl bg-[var(--surface)] p-1.5 shadow-md">
      {["privacy", "terms", "refund"].map((page, i) => (
        <Link key={page} href={`/${page}`} aria-current={page === current ? "page" : undefined}
          className="rounded-xl py-3 text-center text-sm font-bold text-[var(--text)] hover:bg-blue-50 hover:text-blue-700 aria-[current=page]:bg-blue-600 aria-[current=page]:text-white">
          {["Privacy", "Terms", "Refunds"][i]}
        </Link>
      ))}
    </nav>
  )
}
