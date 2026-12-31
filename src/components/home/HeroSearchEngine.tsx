"use client"

import React from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import {
  Building2,
  Calendar,
  Briefcase,
  MapPin,
  Plane,
  Search,
  Sparkles,
  Train,
  Users,
} from "lucide-react"
import {
  formatGuestsSummary,
  formatWhenSummary,
  type SearchCategory,
  type SearchFocusSection,
  type SmartSearchState,
} from "@/components/home/SmartSearchBottomSheet"

const CATEGORY_TABS: {
  id: SearchCategory
  label: string
  route: string
  icon: React.ComponentType<{ className?: string }>
}[] = [
  { id: "Packages", label: "Packages", route: "/packages", icon: Briefcase },
  { id: "Flights", label: "Flights", route: "/flights", icon: Plane },
  { id: "Hotels", label: "Hotels", route: "/hotels", icon: Building2 },
  { id: "Trains", label: "Trains", route: "/trains", icon: Train },
]

interface HeroSearchEngineProps {
  searchState: SmartSearchState
  onUpdateState: React.Dispatch<React.SetStateAction<SmartSearchState>>
  onOpenSheet: (section: SearchFocusSection) => void
  heroImages?: string[]
}

export default function HeroSearchEngine({
  searchState,
  onUpdateState,
  onOpenSheet,
  heroImages = [],
}: HeroSearchEngineProps) {
  const router = useRouter()
  const whenDisplay = formatWhenSummary(searchState)
  const guestsDisplay = searchState.guestsSelected
    ? formatGuestsSummary(searchState.adults, searchState.children)
    : ""

  const activeCategoryConfig =
    CATEGORY_TABS.find((t) => t.id === searchState.category) ?? CATEGORY_TABS[0]

  const handleDirectSearch = () => {
    const params = new URLSearchParams()
    if (searchState.destination.trim()) {
      params.set("search", searchState.destination.trim())
    }
    const whenVal =
      searchState.startDate && searchState.endDate
        ? `${searchState.startDate} to ${searchState.endDate}`
        : searchState.startDate
          ? searchState.startDate
          : searchState.whenPreset
    if (whenVal) {
      params.set("when", whenVal)
    }
    if (searchState.guestsSelected) {
      params.set("guests", String(searchState.adults + searchState.children))
    }

    const q = params.toString()
    router.push(
      q ? `${activeCategoryConfig.route}?${q}` : activeCategoryConfig.route
    )
  }

  const fields = [
    { key: "where", title: "Where to?", value: searchState.destination || "Anywhere", icon: MapPin },
    { key: "when", title: "When?", value: whenDisplay || "Select date", icon: Calendar },
    { key: "guests", title: "Travelers", value: guestsDisplay || formatGuestsSummary(searchState.adults, searchState.children), icon: Users },
  ] as const

  return (
    <section aria-label="Plan your trip">
      <div className="relative isolate bg-sky-100">
        <Image src={heroImages[2] || "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1920&q=85"}
          alt="" fill unoptimized loading="eager" fetchPriority="high"
          className="object-cover object-[65%_55%] -z-20" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(95deg,#f0f7ff_1%,rgba(233,245,255,0.85)_29%,transparent_73%)]" />
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-8 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28">
          <h1 className="font-sans text-[clamp(2rem,8.5vw,4.75rem)] leading-[.98] tracking-[-.055em] font-bold text-[#081834]">
            Travel more,<br />
            <span className="text-[#0757e9]">worry <span className="underline decoration-amber-400 decoration-[.06em] underline-offset-[.12em]">less.</span></span>
          </h1>
          <p className="mt-4 sm:mt-6 text-xs sm:text-lg font-medium text-slate-900 leading-snug">
            Discover amazing places,<br />create unforgettable memories.
          </p>
        </div>
      </div>
      <div className="relative max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 -mt-10 sm:-mt-16">
        <div className="bg-white dark:bg-slate-900 shadow-[0_8px_30px_#123f8221] rounded-3xl p-2 md:p-4">
          <div className="flex items-center gap-1 md:gap-3">
            <div className="flex flex-1 md:flex-none rounded-full bg-slate-100 dark:bg-slate-800 p-1">
              {CATEGORY_TABS.map(({ id, label, icon: Icon }) => (
                <button key={id} aria-pressed={id === searchState.category}
                  onClick={() => onUpdateState(prev => ({...prev, category: id}))}
                  className="flex flex-1 items-center justify-center gap-1 md:gap-2 text-[11px] sm:text-sm font-semibold min-h-10 rounded-full md:px-7 aria-pressed:bg-blue-600 aria-pressed:text-white hover:bg-blue-100 dark:hover:bg-slate-700 cursor-pointer">
                  <Icon className="size-4 hidden min-[365px]:block" />{label}
                </button>
              ))}
            </div>
            <a href="#ai-trip-planner-section" className="ml-auto hidden md:flex items-center gap-2 px-4 text-sm text-blue-600 dark:text-blue-300 font-bold">
              <Sparkles size={17}/>AI Trip Planner
            </a>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-[1.2fr_1fr_1fr_auto] mt-1 sm:mt-3">
            {fields.map(({key, title, value, icon: Icon}) => (
              <button key={key} type="button" onClick={() => onOpenSheet(key)}
                className="min-w-0 flex items-center gap-2 sm:gap-3 px-2 md:px-4 py-2 text-left hover:bg-blue-50 dark:hover:bg-blue-950 rounded-xl cursor-pointer">
                <Icon className="size-5 sm:size-6 text-blue-600 dark:text-blue-400 shrink-0"/>
                <span className="min-w-0">
                  <span className="block text-[11px] sm:text-sm text-[var(--text-secondary)]">{title}</span>
                  <strong className="block truncate text-sm sm:text-base">{value}</strong>
                </span>
              </button>
            ))}
            <button type="button" onClick={handleDirectSearch}
              className="flex gap-2 items-center justify-center m-1 rounded-full min-h-11 bg-blue-600 hover:bg-blue-700 text-white text-sm md:text-base font-bold md:px-9 shadow-md shadow-blue-600/20 cursor-pointer">
              <Search size={19}/>Search
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
