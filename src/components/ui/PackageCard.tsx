"use client"

import React from "react"
import Link from "next/link"
import { Heart, LockKeyhole, MapPin, Star } from "lucide-react"
import { useWishlist } from "@/context/CartWishlistContext"
import { cn } from "@/lib/utils"

export interface PackageCardProps {
  id: string
  title: string
  slug: string
  destination: string
  image: string
  price: number
  originalPrice?: number
  durationDays?: number
  durationLabel?: string
  subtitle?: string
  badge?: string
  rating?: number
  reviewsCount?: number
  variant?: "carousel" | "grid"
  className?: string
}

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&q=80"

function formatReviewCount(count: number): string {
  if (count >= 1000) {
    const k = count / 1000
    return `${Number.isInteger(k) ? k.toFixed(0) : k.toFixed(1).replace(/\.0$/, "")}k`
  }
  return String(count)
}

export function PackageCard({
  id,
  title,
  slug,
  destination,
  image,
  price,
  originalPrice,
  durationDays = 3,
  durationLabel,
  subtitle,
  badge,
  rating,
  reviewsCount,
  variant = "grid",
  className,
}: PackageCardProps) {
  const { toggleWishlist, isWishlisted } = useWishlist()
  const isSaved = isWishlisted(id)

  const computedDurationLabel =
    durationLabel || `${durationDays}D / ${Math.max(1, durationDays - 1)}N`
  const displayBadge = badge || computedDurationLabel
  const displaySubtitle = subtitle
    ? `${destination} • ${subtitle}`
    : badge ? `${destination} • ${computedDurationLabel}` : destination

  const numericPrice = Number(price) || 0
  const numericOriginal = originalPrice ? Number(originalPrice) : 0
  const hasDiscount = numericOriginal > numericPrice && numericPrice > 0
  const discountPercent = hasDiscount
    ? Math.round(((numericOriginal - numericPrice) / numericOriginal) * 100)
    : 0

  const handleToggleWishlist = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    e.stopPropagation()
    toggleWishlist({
      id,
      title,
      slug,
      image: image || FALLBACK_IMAGE,
      location: destination,
      destination,
      duration: computedDurationLabel,
      durationDays,
      price: numericPrice,
      pricePerPerson: numericPrice,
      originalPrice: hasDiscount ? numericOriginal : undefined,
      avgRating: rating,
    })
  }

  const handleLockPriceClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    e.stopPropagation()
    window.dispatchEvent(
      new CustomEvent("open-lock-price-modal", {
        detail: {
          title,
          slug,
          price: numericPrice,
        },
      })
    )
  }

  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-white shadow-sm transition-shadow hover:shadow-md dark:bg-slate-900",
        variant === "carousel"
          ? "w-[calc(50%-6px)] min-w-[165px] shrink-0 snap-start"
          : "min-w-0 w-full",
        className
      )}
    >
      <div className={cn(
        "relative w-full overflow-hidden bg-slate-100 dark:bg-slate-800",
        variant === "carousel" ? "aspect-[4/3] sm:aspect-[16/10]" : "aspect-[16/10]"
      )}>
        {/* eslint-disable-next-line @next/next/no-img-element -- Package images from DB/API can come from varied external hosts and rely on onError fallback */}
        <img
          src={image || FALLBACK_IMAGE}
          alt=""
          loading="lazy"
          decoding="async"
          onError={(e) => {
            if (e.currentTarget.src !== FALLBACK_IMAGE) {
              e.currentTarget.src = FALLBACK_IMAGE
            }
          }}
          className="w-full h-full object-cover motion-safe:group-hover:scale-105 transition-transform duration-500"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/25 via-transparent to-slate-950/10" />
        <span className="absolute top-2.5 left-2 max-w-[calc(100%-3.5rem)] truncate rounded-full bg-slate-950/75 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm sm:top-3 sm:left-3">
          {displayBadge}
        </span>
        <button
          type="button"
          onClick={handleToggleWishlist}
          aria-label={`${isSaved ? "Remove from wishlist" : "Add to wishlist"} — ${title}`}
          aria-pressed={isSaved}
          className={cn(
            "absolute right-1.5 top-1.5 z-10 grid size-9 cursor-pointer place-items-center rounded-full bg-white/95 shadow-sm transition active:scale-95 sm:top-2 sm:right-2 sm:size-10",
            isSaved ? "text-blue-600" : "text-slate-900 hover:text-blue-600"
          )}
        >
          <Heart className={cn("size-[18px]", isSaved && "fill-current")} />
        </button>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-3 sm:gap-3 sm:p-4">
        <div>
          <h3 className="text-sm font-bold leading-tight text-[var(--text)] transition-colors group-hover:text-blue-600 sm:text-lg dark:group-hover:text-blue-400">
            <Link
              href={`/packages/${slug}`}
              className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-blue-500"
            >
              <span className="line-clamp-2">{title}</span>
            </Link>
          </h3>
          <p className="mt-1 flex items-center gap-1 text-[11px] text-[var(--text-secondary)] sm:text-sm">
            <MapPin className="size-3.5 shrink-0 text-[var(--accent)]" />
            <span className="truncate">{displaySubtitle}</span>
          </p>
        </div>
        <div className="mt-auto border-t border-[var(--border)] pt-2">
          {typeof rating === "number" && rating > 0 && (
            <div className="mb-1 flex items-center gap-1 text-xs font-semibold">
              <Star className="size-3.5 fill-amber-400 text-amber-400" />
              {rating.toFixed(1)}
              {typeof reviewsCount === "number" && reviewsCount > 0 && (
                <span className="font-normal text-[var(--text-secondary)]">
                  ({formatReviewCount(reviewsCount)})
                </span>
              )}
            </div>
          )}
          <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
            <span className="text-base font-bold tracking-tight sm:text-xl">
              ₹{Math.round(numericPrice).toLocaleString("en-IN")}
            </span>
            {hasDiscount && (
              <>
                <s className="text-[11px] text-[var(--text-secondary)] sm:text-xs">
                  ₹{Math.round(numericOriginal).toLocaleString("en-IN")}
                </s>
                <span className="rounded-md bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                  {discountPercent}% OFF
                </span>
              </>
            )}
          </div>
          <button
            type="button"
            onClick={handleLockPriceClick}
            aria-label={`Lock price at ₹999 for ${title}`}
            className="relative z-10 mt-2 flex min-h-9 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-blue-600 px-2 text-xs font-bold text-white transition hover:bg-blue-700 active:scale-95 sm:min-h-10 sm:text-sm"
          >
            <LockKeyhole className="size-3.5" />
            Lock @ ₹999
          </button>
        </div>
      </div>
    </article>
  )
}

export default PackageCard
