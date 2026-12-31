"use client"

import React, { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

export interface PackageHeroSlide {
  destination: string
  title: string
  duration: string
  price: number
  originalPrice: number
  slug: string
  image: string
  badge?: string
}

export interface PackagesHeroCarouselProps {
  slides: PackageHeroSlide[]
  autoPlayMs?: number
  className?: string
}

const FALLBACK_HERO_IMAGE =
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=80"

export function PackagesHeroCarousel({
  slides,
  autoPlayMs = 4500,
  className,
}: PackagesHeroCarouselProps) {
  const [slideIdx, setSlideIdx] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({})
  const touchStartXRef = useRef<number | null>(null)

  const currentIdx = slideIdx < slides.length ? slideIdx : 0
  const activeSlide = slides[currentIdx]


  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || isPaused || slides.length <= 1 || autoPlayMs <= 0) return
    const interval = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % slides.length)
    }, autoPlayMs)
    return () => clearInterval(interval)
  }, [isPaused, slides.length, autoPlayMs])

  const goToNext = () => {
    setSlideIdx((prev) => (prev + 1) % slides.length)
  }

  const goToPrev = () => {
    setSlideIdx((prev) => (prev === 0 ? slides.length - 1 : prev - 1))
  }

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null
  }

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    if (touchStartXRef.current === null || slides.length <= 1) return
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current
    const deltaX = endX - touchStartXRef.current
    touchStartXRef.current = null
    if (Math.abs(deltaX) < 36) return
    if (deltaX < 0) goToNext()
    else goToPrev()
  }

  if (!activeSlide) return null

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured holiday packages"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className={cn(
        "md:rounded-3xl overflow-hidden relative h-60 md:h-72 bg-slate-900 border border-slate-200/70 dark:border-slate-800 shadow-sm select-none group",
        className
      )}
    >
      {/* Background Slide Media */}
      {slides.map((slide, idx) => {
        const isCurrent = idx === currentIdx
        const imageSrc = failedImages[slide.slug]
          ? FALLBACK_HERO_IMAGE
          : slide.image || FALLBACK_HERO_IMAGE

        return (
          <div
            key={slide.slug}
            aria-hidden={!isCurrent}
            className={cn(
              "absolute inset-0 transition-opacity duration-700 ease-out",
              isCurrent
                ? "opacity-100"
                : "opacity-0 pointer-events-none"
            )}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- Hero slides may use external Unsplash or provider URLs with graceful onError fallback */}
            <img
              src={imageSrc}
              alt={slide.title}
              loading={idx === 0 ? "eager" : "lazy"}
              decoding="async"
              onError={() => {
                setFailedImages((prev) =>
                  prev[slide.slug] ? prev : { ...prev, [slide.slug]: true }
                )
              }}
              className="w-full h-full object-cover"
            />
          </div>
        )
      })}

      {/* Deep Slate Contrast Overlays (Zero pink/rose) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-slate-950/65 via-slate-900/25 to-transparent pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent pointer-events-none"
      />

      {/* Foreground Content */}
      <div className="relative z-10 h-full flex flex-col justify-end p-4 pb-12 md:px-9 md:pb-14">
        <h1 className="text-white text-xs sm:text-sm font-semibold mb-2">Featured holidays</h1>
        <div>
          <h2 className="text-2xl md:text-4xl max-w-3xl leading-tight font-bold text-white tracking-tight line-clamp-2 drop-shadow-sm">
            {activeSlide.title}
          </h2>
          <p className="text-sm md:text-base text-slate-100 font-medium mt-1 truncate">
            📍 {activeSlide.destination} • {activeSlide.duration}
          </p>

          <div className="flex items-center justify-between gap-2 mt-2">
            {/* Price & View trip CTA */}
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-lg sm:text-2xl font-bold text-white tracking-tight tabular-nums shrink-0">
                ₹{activeSlide.price.toLocaleString("en-IN")}
              </span>
              {activeSlide.originalPrice > activeSlide.price && (
                <span className="text-[10px] sm:text-xs text-slate-300/70 line-through tabular-nums hidden sm:inline shrink-0">
                  ₹{activeSlide.originalPrice.toLocaleString("en-IN")}
                </span>
              )}
              <Link
                href={`/packages/${activeSlide.slug}`}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm px-4 py-3 rounded-full shadow-sm active:scale-95 transition shrink-0 whitespace-nowrap"
              >
                Explore Deal →
              </Link>
            </div>

            {/* Pagination and slide controls */}
            {slides.length > 1 && (
              <div className="absolute top-4 right-4 flex items-center gap-1.5 shrink-0">
                <div
                  role="tablist"
                  aria-label="Featured package slides"
                  className="flex items-center gap-1 mr-0.5"
                >
                  {slides.map((slide, idx) => {
                    const isCurrent = idx === currentIdx
                    return (
                      <button
                        key={slide.slug}
                        type="button"
                        role="tab"
                        aria-selected={isCurrent}
                        aria-label={`Go to slide ${idx + 1}: ${slide.destination}`}
                        onClick={() => setSlideIdx(idx)}
                        className={cn(
                          "h-1.5 rounded-full transition-all duration-300 cursor-pointer",
                          isCurrent
                            ? "w-4 bg-white"
                            : "w-1.5 bg-white/45 hover:bg-white/75"
                        )}
                      />
                    )
                  })}
                </div>

                <button
                  type="button"
                  onClick={goToPrev}
                  aria-label="Previous featured package"
                  className="w-10 h-10 bg-white hover:bg-blue-50 text-slate-900 rounded-full flex items-center justify-center border border-white/15 transition active:scale-95 cursor-pointer shrink-0"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={goToNext}
                  aria-label="Next featured package"
                  className="w-10 h-10 bg-white hover:bg-blue-50 text-slate-900 rounded-full flex items-center justify-center border border-white/15 transition active:scale-95 cursor-pointer shrink-0"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default PackagesHeroCarousel
