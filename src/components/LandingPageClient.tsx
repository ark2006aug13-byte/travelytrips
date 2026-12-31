"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, ChevronRight, Heart, Headset, Leaf, MapPin, TreePalm, ShieldCheck, Sparkles, Star, Tickets, WandSparkles } from "lucide-react"
import SavedDestination from "./SavedDestination"
import { popularDestinations } from "./home/popular"
import { useWishlist } from "@/context/CartWishlistContext"

// Modular components fulfilling T3, T4, T7, T10
import StatsStrip from "@/components/StatsStrip"
import FavouriteTrips from "@/components/FavouriteTrips"
import VideoSection from "@/components/VideoModal"
import ReviewsCarousel from "@/components/ReviewsCarousel"
import DownloadAppCTA from "@/components/DownloadAppCTA"
import WeekendGetaways from "@/components/WeekendGetaways"

import AiPlannerForm from "@/components/AiPlannerForm"
import PackageCard from "@/components/ui/PackageCard"
import HeroSearchEngine from "@/components/home/HeroSearchEngine"
import FlashSaleBanner from "@/components/home/FlashSaleBanner"
import StickySearchPill from "@/components/home/StickySearchPill"
import SmartSearchBottomSheet, {
  type SearchFocusSection,
  type SmartSearchState,
} from "@/components/home/SmartSearchBottomSheet"

type Destination = {
  name: string
  country: string
  image: string
  category: string
  minPrice?: number
}

type Package = {
  id: string
  title: string
  slug: string
  description: string
  country: string
  destination: string
  category: string
  durationDays: number
  pricePerPerson: number
  originalPrice?: number
  badge?: string
  images: string[]
  avgRating: number
  totalReviews: number
  provider?: {
    businessName: string
  }
}

type Props = {
  session: unknown
  packages: Package[]
  allDestinations: Destination[]
  heroImages?: string[]
  totalApprovedPackages?: number
}

const benefits = [
  { title: "Picked trips", icon: TreePalm, color: "bg-blue-50 text-emerald-600", href: "#featured-packages" },
  { title: "Secure booking", icon: ShieldCheck, color: "bg-teal-50 text-teal-600", href: "/terms" },
  { title: "Trip planner", icon: WandSparkles, color: "bg-indigo-50 text-blue-600", href: "#ai-trip-planner-section" },
  { title: "24/7 support", icon: Headset, color: "bg-sky-50 text-blue-600", href: "/contact" },
  { title: "Weekend trips", icon: Tickets, color: "bg-orange-50 text-orange-600", href: "/packages?weekend=true" },
]
export default function LandingPageClient({
  packages,
  allDestinations = [],
  heroImages = [],
  totalApprovedPackages,
}: Props) {
  const {toggleWishlist, isWishlisted} = useWishlist()
  const [searchState, setSearchState] = useState<SmartSearchState>({
    category: "Packages",
    destination: "",
    whenPreset: "",
    startDate: "",
    endDate: "",
    adults: 2,
    children: 0,
    guestsSelected: false,
  })
  const [isSearchSheetOpen, setIsSearchSheetOpen] = useState(false)
  const [searchSheetSection, setSearchSheetSection] =
    useState<SearchFocusSection>("where")

  const handleOpenSearchSheet = (section: SearchFocusSection = "where") => {
    setSearchSheetSection(section)
    setIsSearchSheetOpen(true)
  }

  // Scroll smoothly to in-page AI Planner if select-ai-planner-tab event fires
  useEffect(() => {
    const handleSelectTab = () => {
      const el = document.getElementById("ai-trip-planner-section")
      el?.scrollIntoView({ behavior: "smooth", block: "start" })
    }
    window.addEventListener("select-ai-planner-tab", handleSelectTab)
    return () => {
      window.removeEventListener("select-ai-planner-tab", handleSelectTab)
    }
  }, [])

  return (
    <main className="w-full max-w-full overflow-x-hidden min-h-screen bg-[var(--bg)] text-[var(--text)] transition-colors pb-28 font-sans">
      {/* Floating Sticky Search Pill on Scroll */}
      <StickySearchPill
        searchState={searchState}
        onOpenSheet={handleOpenSearchSheet}
      />

      {/* ══════════════════════════════════════════════════════════════
          1. HERO SECTION & SMART BOOKING SEARCH ENGINE
      ══════════════════════════════════════════════════════════════ */}
      <HeroSearchEngine
        searchState={searchState}
        onUpdateState={setSearchState}
        onOpenSheet={handleOpenSearchSheet}
        heroImages={heroImages}
      />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="grid grid-cols-5 gap-1.5 sm:gap-4 mt-4 md:mt-6">
          {benefits.map(({title, icon: Icon, color, href}) => (
            <Link href={href} key={title} className={`flex flex-col lg:flex-row items-center justify-center rounded-2xl py-2 sm:py-4 gap-1 lg:gap-3 hover:shadow-md transition-shadow ${color}`}>
              <Icon className="size-5 sm:size-7" />
              <span className="text-center max-w-14 lg:max-w-none text-slate-900 text-[10px] sm:text-xs lg:text-sm font-semibold leading-tight">{title}</span>
            </Link>
          ))}
        </div>

        <section className="mt-5 md:mt-9">
          <div className="flex items-center justify-between mb-2 md:mb-4">
            <h2 className="flex items-center gap-1.5 font-sans font-bold tracking-tight text-lg md:text-3xl">
              <MapPin className="size-5 md:size-7 text-blue-600"/>Popular Destinations
            </h2>
            <Link className="flex items-center gap-1 text-blue-600 dark:text-blue-300 font-semibold text-xs md:text-sm" href="/destinations">View all <ArrowRight size={15}/></Link>
          </div>
          <div className="flex overflow-x-auto no-scrollbar snap-x gap-2 md:gap-4 lg:grid lg:grid-cols-6">
            {popularDestinations.map(dest => (
              <article key={dest.name} className="relative snap-start shrink-0 w-[32%] sm:w-[22%] lg:w-auto">
                <Link href={`/destinations/${encodeURIComponent(dest.name.toLowerCase())}`}
                className="relative overflow-hidden group isolate flex flex-col justify-end aspect-[.84] rounded-2xl md:rounded-3xl p-2 md:p-4 text-white bg-slate-700">
                <Image src={dest.image} fill unoptimized alt="" className="object-cover -z-20 motion-safe:group-hover:scale-105 transition-transform duration-500"/>
                <span className="absolute inset-0 -z-10 bg-linear-to-t from-slate-950/90 via-slate-950/10 to-transparent"/>
                <strong className="text-sm md:text-xl tracking-tight">{dest.name}</strong>
                <span className="text-[10px] md:text-xs">{dest.subtitle}</span>
                <ChevronRight className="hidden xl:block absolute bottom-4 right-3 size-5 md:size-7 p-1 rounded-full bg-white/90 text-slate-900"/>
                </Link>
                <div className="absolute top-1 right-1"><SavedDestination name={dest.name}/></div>
              </article>
            ))}
          </div>
        </section>

        {packages.length > 0 && (
          <section className="mt-5 md:mt-9 mb-6">
            <div className="flex items-center justify-between mb-2 md:mb-4">
              <h2 className="flex items-center gap-1.5 font-sans font-bold tracking-tight text-lg md:text-3xl">
                <Sparkles className="size-5 md:size-7 text-amber-400 fill-amber-400"/>Curated Trips
              </h2>
              <Link className="flex items-center gap-1 text-blue-600 dark:text-blue-300 font-semibold text-xs md:text-sm" href="/packages">View all <ArrowRight size={15}/></Link>
            </div>
            <div className="flex overflow-x-auto no-scrollbar snap-x gap-2 md:gap-4 lg:grid lg:grid-cols-4">
              {packages.slice(0,4).map(pkg => {
                const image = pkg.images[0] || heroImages[0]
                const saved = isWishlisted(pkg.id)
                return (
                  <article key={pkg.id} className="relative isolate snap-start shrink-0 w-[48%] sm:w-[35%] lg:w-auto overflow-hidden rounded-2xl md:rounded-3xl bg-slate-700 text-white">
                    <Link href={`/packages/${pkg.slug}`} className="relative group flex flex-col justify-end h-full min-h-40 md:min-h-56 p-3 md:p-5 pt-12 md:pt-14">
                      <Image src={image} fill unoptimized alt="" className="object-cover -z-20 motion-safe:group-hover:scale-105 transition-transform duration-500"/>
                      <span className="absolute inset-0 -z-10 bg-linear-to-t from-slate-950/95 via-slate-950/45 to-transparent"/>
                      <strong className="line-clamp-2 text-sm md:text-xl leading-tight">{pkg.title}</strong>
                      <span className="text-xs mt-1 truncate">{pkg.destination}</span>
                      <span className="text-[11px] md:text-sm mt-3 font-semibold">{pkg.durationDays} days · ₹{pkg.pricePerPerson.toLocaleString("en-IN")}</span>
                      {pkg.totalReviews > 0 && <span className="flex gap-1 items-center absolute top-3 left-3 bg-slate-950/70 rounded-full px-2 py-1 text-xs"><Star size={12} className="fill-amber-400 text-amber-400"/>{pkg.avgRating.toFixed(1)}</span>}
                    </Link>
                    <button aria-label={`Save ${pkg.title}`} aria-pressed={saved} className="absolute top-1 right-1 size-11 grid place-items-center cursor-pointer" onClick={() => toggleWishlist({...pkg,image})}>
                      <Heart size={21} className={saved ? "fill-blue-600" : "fill-black/30 drop-shadow-md"}/>
                    </button>
                  </article>
                )
              })}
            </div>
          </section>
        )}
        <details className="rounded-2xl bg-linear-to-r from-teal-50 via-emerald-50 to-teal-100 px-3 py-3 sm:px-6 sm:py-4 text-slate-900">
          <summary className="flex cursor-pointer items-center gap-2 sm:gap-4">
            <Leaf className="size-6 sm:size-8 shrink-0 text-emerald-700 fill-emerald-200" />
            <span className="text-xs sm:text-sm"><strong className="block text-sm sm:text-lg">Travel responsibly</strong>Small steps for greener trips</span>
            <span className="ml-auto flex shrink-0 items-center gap-1 rounded-full bg-white/80 px-3 py-2 text-xs sm:text-sm font-bold ring-1 ring-teal-800/40">Learn more <ArrowRight size={14} /></span>
          </summary>
          <p className="mt-3 text-sm">Carry a refillable bottle, choose locally owned stays and use public transport when you can. On trails, stick to marked paths and take your waste back with you.</p>
        </details>
      </div>
      <div className="max-w-7xl mx-auto md:px-6 lg:px-8">
        <FlashSaleBanner />
      </div>
      <FavouriteTrips />
      <WeekendGetaways />
      {/* ══════════════════════════════════════════════════════════════
          5. FEATURED HOLIDAY PACKAGES (2-Up Mobile, 4-Card Desktop Grid)
      ══════════════════════════════════════════════════════════════ */}
      <section
        id="featured-packages"
        aria-label="Featured Travel Packages"
        className="max-w-7xl mx-auto px-0 md:px-6 lg:px-8 my-6 sm:my-12 scroll-mt-20 overflow-hidden"
      >
        <div className="px-4 sm:px-6 md:px-0 mb-3 sm:mb-4">
          <div className="text-xs font-semibold tracking-wider uppercase text-amber-600 dark:text-amber-400 flex items-center gap-1.5 mb-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>CURATED MULTI-DAY ITINERARIES</span>
          </div>
          <div className="flex items-center justify-between gap-2 mb-2">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-heading">
              Featured Holiday Packages
            </h2>
            <Link
              href="/packages"
              className="text-xs sm:text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline shrink-0 flex items-center gap-0.5"
            >
              <span>
                {totalApprovedPackages && totalApprovedPackages > 0
                  ? `View all ${totalApprovedPackages} packages`
                  : "View all packages"}
              </span>
              <span>→</span>
            </Link>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-2xl font-normal leading-relaxed mb-6">
            All-inclusive packages with flights, top-rated hotels, transfers, sightseeing and 24/7 on-trip assistance
          </p>
        </div>

        {/* 2 cards per screen on mobile, 4-col on desktop (2 rows of 4 = 8 total) */}
        <div className="flex items-stretch md:grid md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 overflow-x-auto no-scrollbar scrollbar-hide snap-x snap-mandatory px-4 sm:px-6 md:px-0 pb-2 md:pb-0 scroll-pl-4 sm:scroll-pl-6 md:scroll-pl-0">
          {packages.slice(0, 8).map((pkg: Package) => (
            <PackageCard
              key={pkg.id}
              id={pkg.id}
              title={pkg.title}
              slug={pkg.slug}
              destination={pkg.destination}
              image={
                pkg.images?.[0] ||
                "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&q=80"
              }
              price={Number(pkg.pricePerPerson)}
              originalPrice={pkg.originalPrice}
              durationDays={pkg.durationDays}
              badge={pkg.badge}
              rating={pkg.avgRating}
              reviewsCount={pkg.totalReviews}
              variant="carousel"
              className="md:w-full md:min-w-0 md:shrink"
            />
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          6. WATCH BEFORE YOU WANDER (2-Up Horizontal Video Slider)
      ══════════════════════════════════════════════════════════════ */}
      <div id="video-previews" className="max-w-7xl mx-auto px-0 md:px-6 lg:px-8 my-6 sm:my-12 scroll-mt-20 overflow-hidden">
        <VideoSection />
      </div>

      {/* ══════════════════════════════════════════════════════════════
          7. AI TRIP PLANNER SECTION (In-Page Styled Section)
      ══════════════════════════════════════════════════════════════ */}
      <section
        id="ai-trip-planner-section"
        aria-label="AI Trip Planner"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-6 sm:my-12 scroll-mt-20"
      >
        <div className="rounded-2xl sm:rounded-3xl border border-blue-500/20 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white p-5 sm:p-8 lg:p-10 shadow-xl">
          <div className="mb-6">
            <div className="text-xs font-semibold tracking-wider uppercase text-amber-400 flex items-center gap-1.5 mb-1.5">
              <span>✨ ZERO-EFFORT VACATION PLANNING</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white mb-2 font-heading">
              AI Trip Planner
            </h2>
            <p className="text-sm text-slate-300 max-w-2xl font-normal leading-relaxed">
              Tell us what you love, and our AI will build a personalized day-by-day itinerary in seconds.
            </p>
          </div>

          <AiPlannerForm />
        </div>
      </section>


      {/* ══════════════════════════════════════════════════════════════
          9. YOUR POCKET TRAVEL ASSISTANT (APP DOWNLOAD BANNER)
      ══════════════════════════════════════════════════════════════ */}
      <DownloadAppCTA />

      {/* ══════════════════════════════════════════════════════════════
          10. REVIEWS CAROUSEL & STATS STRIP (RIGHT ABOVE FOOTER)
      ══════════════════════════════════════════════════════════════ */}
      <ReviewsCarousel />
      <StatsStrip />

      {/* ══════════════════════════════════════════════════════════════
          FOOTER
      ══════════════════════════════════════════════════════════════ */}
      <footer className="border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 mt-16 pt-12 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-1.5 mb-3">
              <Image src="/logo-icon.png" alt="Travelytrips" width={28} height={28} className="h-7 w-auto object-contain" />
              <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                travelytrips<span className="text-blue-600">.</span>
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-sm font-normal">
              Travelytrips is your trusted holiday companion, handcrafting unforgettable journeys across 40+ destinations with curated stays, private transfers, and round-the-clock on-trip support.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">Destinations</h4>
            <ul className="space-y-2.5 text-xs text-slate-500 dark:text-slate-400 font-normal">
              {(allDestinations.length > 0
                ? allDestinations.slice(0, 6).map((dest) => ({
                    label: dest.name,
                    query: dest.name,
                  }))
                : [
                    { label: "Kashmir", query: "Kashmir" },
                    { label: "Himachal Pradesh", query: "Himachal" },
                    { label: "Kerala", query: "Kerala" },
                    { label: "Bali", query: "Bali" },
                    { label: "Maldives", query: "Maldives" },
                    { label: "Switzerland", query: "Switzerland" },
                  ]
              ).map((item) => (
                <li key={item.label}>
                  <Link
                    href={`/packages?search=${encodeURIComponent(item.query)}`}
                    className="hover:text-blue-600 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">Trip Themes</h4>
            <ul className="space-y-2.5 text-xs text-slate-500 dark:text-slate-400 font-normal">
              <li><Link href="/packages?category=Weekend" className="hover:text-blue-600 transition-colors">Weekend Escapes</Link></li>
              <li><Link href="/packages?category=Honeymoon" className="hover:text-blue-600 transition-colors">Honeymoon Specials</Link></li>
              <li><Link href="/packages?category=International" className="hover:text-blue-600 transition-colors">International Tours</Link></li>
              <li><Link href="/packages?category=Adventure" className="hover:text-blue-600 transition-colors">Adventure Trips</Link></li>
              <li><Link href="/packages?category=Family" className="hover:text-blue-600 transition-colors">Family Vacations</Link></li>
              <li><Link href="/packages?category=Heritage" className="hover:text-blue-600 transition-colors">Cultural Heritage</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">Company & Help</h4>
            <ul className="space-y-2.5 text-xs text-slate-500 dark:text-slate-400 font-normal">
              <li><Link href="/about" className="hover:text-blue-600 transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-blue-600 transition-colors">Contact & 24/7 Support</Link></li>
              <li><Link href="/about#faqs" className="hover:text-blue-600 transition-colors">FAQs</Link></li>
              <li><Link href="/refund" className="hover:text-blue-600 transition-colors">Cancellation Policy</Link></li>
              <li><Link href="/privacy" className="hover:text-blue-600 transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-blue-600 transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 pt-6 border-t border-slate-100 dark:border-slate-800 text-center text-xs text-slate-400 font-normal">
          © 2026 Travelytrips Technologies Inc. All rights reserved. Made with ❤️ for travelers worldwide.
        </div>
      </footer>

      <SmartSearchBottomSheet
        isOpen={isSearchSheetOpen}
        onClose={() => setIsSearchSheetOpen(false)}
        initialSection={searchSheetSection}
        searchState={searchState}
        onUpdateState={setSearchState}
      />
    </main>
  )
}
