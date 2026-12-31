"use client"

import { useWishlist } from "@/context/CartWishlistContext"
import TravelHeader from "@/components/ui/TravelHeader"
import Link from "next/link"
import Image from "next/image"
import { SavedPlaces } from "@/components/SavedDestination"
import { useSession } from "next-auth/react"

import { Heart, ArrowRight, Trash2, Star } from "lucide-react"

export default function WishlistPage() {
  const { status } = useSession()
  const { wishlist, removeFromWishlist } = useWishlist()

  const formatPrice = (price: number) =>
    `₹${price.toLocaleString("en-IN")}`

  return (
    <div className="min-h-screen bg-[var(--bg)] pt-4 pb-10">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-5">
          <TravelHeader title="My saved trips" caption="Keep your favourite places and packages together." photo="1537996194471-e657df975ab4">
            <Link href="/packages" className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-bold text-blue-700 hover:bg-blue-50">
              Explore packages <ArrowRight size={16} />
            </Link>
          </TravelHeader>
        </div>

        <SavedPlaces />
        {status === "loading" ? (
          <div role="status" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <span className="sr-only">Loading saved packages</span>
            {[1, 2, 3, 4].map(n => <div key={n} className="h-48 rounded-2xl bg-blue-100/60 dark:bg-slate-800 motion-safe:animate-pulse" />)}
          </div>
        ) : wishlist.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {wishlist.map((pkg) => (
              <div
                key={pkg.id}
                className="group rounded-3xl overflow-hidden border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent-border-strong)] hover:shadow-lg transition-all duration-300 flex flex-col h-full relative"
              >
                
                {/* Image */}
                <div className="relative h-48 overflow-hidden bg-[var(--surface-2)] shrink-0">
                  <Image
                    src={pkg.image}
                    alt={pkg.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    unoptimized
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Remove Button Overlay */}
                  <button
                    onClick={() => removeFromWishlist(pkg.id)}
                    className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-blue-600 flex items-center justify-center shadow-md transition-all active:scale-95 cursor-pointer"
                    title="Remove from Wishlist"
                  >
                    <Trash2 className="w-4.5 h-4.5" />
                  </button>

                  {/* Rating Badge */}
                  <div className="absolute top-4 left-4 flex items-center gap-1 px-2.5 py-1 rounded-lg bg-black/60 text-white text-[10px] font-bold">
                    <Star className="w-3 h-3 text-[var(--warning)] fill-[var(--warning)]" />
                    <span>{(pkg.avgRating ?? 4.8).toFixed(1)}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col flex-grow justify-between">
                  <div className="space-y-2">
                    <p className="text-[var(--text-muted)] text-[10px] font-extrabold uppercase tracking-wider">
                      📍 {pkg.destination}
                    </p>
                    <h3 className="text-[var(--text)] font-bold text-base line-clamp-2 font-sans leading-snug group-hover:text-[var(--accent)] transition-colors">
                      <Link href={`/packages/${pkg.slug}`}>
                        {pkg.title}
                      </Link>
                    </h3>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[var(--border)] flex items-center justify-between">
                    <div>
                      <p className="text-[var(--text-muted)] text-[9px] font-bold uppercase tracking-wider">Starting from</p>
                      <p className="text-[var(--text)] font-bold text-base leading-none mt-0.5">
                        {formatPrice(Number(pkg.pricePerPerson ?? pkg.price ?? 0))}
                      </p>
                    </div>

                    <Link
                      href={`/packages/${pkg.slug}`}
                      className="px-4 py-2 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-xs font-bold transition-all shadow-[var(--shadow-sm)] hover:-translate-y-0.5"
                    >
                      View & Book
                    </Link>
                  </div>
                </div>

              </div>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="mx-auto text-center py-9 px-6 rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-sm)]">
            <div className="w-16 h-16 rounded-full bg-blue-500/10 text-blue-600 flex items-center justify-center mx-auto mb-6">
              <Heart className="w-8 h-8 fill-blue-600" />
            </div>
            <h2 className="text-xl font-bold text-[var(--text)] font-sans">No packages saved yet</h2>
            <p className="text-[var(--text-secondary)] text-sm mt-2 max-w-xs mx-auto">
              Use the heart on a package to save it here.
            </p>
            <Link
              href="/destinations"
              className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-bold transition-all shadow-[var(--shadow)] hover:-translate-y-0.5"
            >
              Discover destinations
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}

      </div>
    </div>
  )
}
