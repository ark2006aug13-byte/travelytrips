"use client"

import React, { useState, useRef, useEffect } from "react"
import { Sparkles, ArrowRight, MapPin } from "lucide-react"
import TravelHeader from "@/components/ui/TravelHeader"
import AiPlannerForm, { type AiPlannerTriggerRequest } from "@/components/AiPlannerForm"

export default function AiPlannerPage() {
  const [selectedPrompt, setSelectedPrompt] = useState<AiPlannerTriggerRequest | null>(null)
  const formCardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window === "undefined") return
    const dest = new URLSearchParams(window.location.search).get("destination")?.trim()
    if (!dest) return
    const frame = requestAnimationFrame(() => {
      setSelectedPrompt({
        destination: dest,
        duration: "5 Days / 4 Nights",
        travelStyle: "Adventure & Sightseeing",
        triggerKey: Date.now(),
      })
    })
    return () => cancelAnimationFrame(frame)
  }, [])

  const popularPrompts = [
    { label: "Swiss Alps Panoramic Rail & Villages (6D/5N)", destination: "Interlaken, Switzerland" },
    { label: "Maldives Overwater Lagoon Retreat (5D/4N)", destination: "North Malé, Maldives" },
    { label: "Bali Ubud Waterfalls & Pool Villas (7D/6N)", destination: "Ubud, Bali" },
    { label: "Rishikesh Himalayan Camp & White Water Rafting (3D/2N)", destination: "Rishikesh, India" },
  ]

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] font-sans py-4 sm:py-6 px-3 sm:px-6 lg:px-12">
      <div className="max-w-[1200px] mx-auto space-y-4">
        
        <TravelHeader title="AI Trip Planner" photo="1476514525535-07fb3b4ae5f1"
          caption="Choose a destination, trip length and travel style to build a day-by-day itinerary." />

        {/* Unified AI Planner Form Card */}
        <div
          ref={formCardRef}
          className="relative sm:mx-6 sm:-mt-7 rounded-2xl sm:rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-7 shadow-md"
        >
          <div className="border-b border-slate-100 dark:border-slate-800 pb-3 mb-5">
            <h2 className="text-lg sm:text-xl font-black font-sans tracking-tight flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <span>Plan your trip</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Select your parameters below to generate a tailored day-by-day travel plan.
            </p>
          </div>

          <AiPlannerForm externalTrigger={selectedPrompt} />

          {/* Quick Inspiration Prompts */}
          <div className="mt-8 pt-5 border-t border-slate-100 dark:border-slate-800">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              Trending Destination Ideas
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {popularPrompts.map((p, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    const duration = p.label.includes("6D")
                      ? "7 Days / 6 Nights"
                      : p.label.includes("3D")
                        ? "3 Days / 2 Nights"
                        : "5 Days / 4 Nights"
                    const travelStyle =
                      p.label.includes("Adventure") || p.label.includes("Rafting")
                        ? "Adventure & Sightseeing"
                        : "Romantic & Relaxing"

                    setSelectedPrompt({
                      destination: p.destination,
                      duration,
                      travelStyle,
                      triggerKey: Date.now(),
                    })
                    formCardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
                  }}
                  className="flex items-center justify-between p-3 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 hover:border-blue-500 text-left transition group cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
                    <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {p.label}
                    </span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
