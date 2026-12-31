"use client"

import Image from "next/image"
import { MapPin, Clock, Star, Building2 } from "lucide-react"
import type { CheckoutPackage } from "./types"

interface PackageSummaryCardProps {
  pkg: CheckoutPackage
}

export default function PackageSummaryCard({ pkg }: PackageSummaryCardProps) {
  const coverImage = pkg.images?.[0]

  return (
    <div className="p-2.5 sm:p-3 rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-[0_6px_22px_rgba(24,58,112,0.06)] flex items-center gap-3 sm:gap-5">
      <div className="relative w-1/3 min-h-32 self-stretch rounded-2xl overflow-hidden flex-shrink-0 bg-[var(--surface-2)]">
        {coverImage ? (
          <Image
            src={coverImage}
            alt={pkg.title}
            fill
            sizes="(max-width: 1024px) 33vw, 210px"
            unoptimized
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-xs text-[var(--text-muted)]">
            No image
          </div>
        )}
      </div>

      <div className="min-w-0 flex-1 py-2 pr-1 space-y-1.5 wrap-anywhere">
        <h2 className="text-base sm:text-xl font-bold text-[var(--text)] font-sans leading-snug line-clamp-2">
          {pkg.title}
        </h2>

        <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 text-xs text-[var(--text-secondary)]">
          <span className="inline-flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-[var(--accent)]" />
            {pkg.destination}
            {pkg.country ? `, ${pkg.country}` : ""}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-[var(--accent)]" />
            {pkg.durationDays} {pkg.durationDays === 1 ? "Day" : "Days"}
          </span>
          {Number(pkg.avgRating) > 0 && (
            <span className="inline-flex items-center gap-1 font-semibold text-[var(--text)]">
              <Star className="w-3.5 h-3.5 text-[var(--warning)] fill-[var(--warning)]" />
              {Number(pkg.avgRating).toFixed(1)}
            </span>
          )}
        </div>

        <p className="text-xs text-[var(--text-muted)] inline-flex items-center gap-1.5">
          <Building2 className="w-3.5 h-3.5" />
          <span>Operated by {pkg.provider.businessName}</span>
        </p>
      </div>
    </div>
  )
}
