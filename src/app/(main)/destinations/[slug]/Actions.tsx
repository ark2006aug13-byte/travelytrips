"use client"

import { useState } from "react"
import { Share2, Heart } from "lucide-react"
import { useWishlist, type WishlistTripItem } from "@/context/CartWishlistContext"

export function Share() {
  const [message, setMessage] = useState("")
  async function share() {
    try {
      if (navigator.share) return await navigator.share({ url: location.href })
      await navigator.clipboard.writeText(location.href)
      setMessage("Link copied")
    } catch (error) {
      if (!(error instanceof Error && error.name === "AbortError")) setMessage("Copy the address from your browser")
    }
    setTimeout(() => setMessage(""), 3000)
  }
  return <button type="button" aria-label="Share destination" onClick={share}
    className="relative grid size-9 sm:size-11 place-items-center rounded-full bg-white text-slate-900">
    <Share2 size={18} />
    {message && <span role="status" className="absolute top-full right-0 mt-2 w-max max-w-52 rounded-xl bg-white px-3 py-2 text-sm">{message}</span>}
  </button>
}

export function SaveTrip({ trip }: { trip: WishlistTripItem }) {
  const { toggleWishlist, isInWishlist } = useWishlist()
  const saved = isInWishlist(trip.id)
  return <button aria-label={`Save ${trip.title}`} aria-pressed={saved} onClick={() => toggleWishlist(trip)}
    className="grid size-9 shrink-0 place-items-center rounded-full hover:bg-blue-50 hover:text-blue-600">
    <Heart size={18} className={saved ? "fill-blue-600 text-blue-600" : ""} />
  </button>
}
