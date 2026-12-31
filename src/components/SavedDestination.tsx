"use client"

import { useSyncExternalStore } from "react"
import { Heart } from "lucide-react"
import Link from "next/link"

const key = "travely_saved_places"
function subscribe(refresh: () => void) {
  window.addEventListener("storage", refresh)
  window.addEventListener(key, refresh)
  return () => {
    window.removeEventListener("storage", refresh)
    window.removeEventListener(key, refresh)
  }
}

function usePlaces(): string[] {
  const value = useSyncExternalStore(subscribe, () => localStorage.getItem(key), () => null)
  try {
    const places = JSON.parse(value ?? "[]")
    return Array.isArray(places) ? places.filter(p => typeof p === "string") : []
  } catch { return [] }
}

export default function SavedDestination({ name }: { name: string }) {
  const places = usePlaces()
  const saved = places.includes(name)
  function toggle() {
    localStorage.setItem(key, JSON.stringify(saved ? places.filter(p => p !== name) : [...places, name]))
    window.dispatchEvent(new Event(key))
  }
  return <button type="button" aria-label={`Save ${name} on this device`} aria-pressed={saved} onClick={toggle}
    className="grid size-9 sm:size-11 place-items-center rounded-full bg-white text-slate-900 shadow-sm hover:text-blue-600">
    <Heart size={19} className={saved ? "fill-blue-600 text-blue-600" : ""} />
  </button>
}

export function SavedPlaces() {
  const places = usePlaces()
  if (!places.length) return null
  return <section className="mb-8">
    <h2 className="mb-3 font-bold">Destinations saved on this device</h2>
    <div className="flex flex-wrap gap-3">{places.map(place =>
      <div key={place} className="flex items-center gap-3 rounded-full bg-blue-50 text-blue-800 pl-4 p-1">
        <Link href={`/destinations/${encodeURIComponent(place.toLowerCase())}`}>{place}</Link>
        <SavedDestination name={place} />
      </div>)}</div>
  </section>
}
