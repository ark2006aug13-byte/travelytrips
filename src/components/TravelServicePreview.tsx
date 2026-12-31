import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Bus, ChevronLeft, Hotel, Plane, TrainFront } from "lucide-react"
import { popularDestinations } from "@/components/home/popular"

const services = {
  flights: {
    icon: Plane,
    title: "Flights",
    subtitle: "Domestic and international routes",
    photo: "1439066615861-d1af74d74000",
    description: "Flight booking is coming soon. For now, check the flight inclusions in each holiday package before you book.",
  },
  hotels: {
    icon: Hotel,
    title: "Hotels",
    subtitle: "Boutique stays and island resorts",
    photo: "1540541338287-41700207dee6",
    description: "Standalone hotel booking is coming soon. Explore holiday packages to compare stays and meal plans.",
  },
  trains: {
    icon: TrainFront,
    title: "Trains",
    subtitle: "Rail journeys across India",
    photo: "1626621341517-bbf3d9990a23",
    description: "Train ticket booking is coming soon. In the meantime, browse holiday itineraries and check which transfers are included.",
  },
  buses: {
    icon: Bus,
    title: "Buses",
    subtitle: "Intercity rides and weekend escapes",
    photo: "1599661046289-e31897846e41",
    description: "Bus ticket booking is coming soon. Explore nearby destinations and check each package for pickup points and road transfers.",
  },
}

export default function TravelServicePreview({ service }: { service: keyof typeof services }) {
  const { title, subtitle, photo, description, icon: Icon } = services[service]
  return (
    <div className="pb-28">
      <div className="relative isolate overflow-hidden bg-slate-800 text-white">
        <Image fill unoptimized loading="eager" alt="" className="-z-20 object-cover"
          src={`https://images.unsplash.com/photo-${photo}?auto=format&fit=crop&w=1920&q=85`} />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-slate-950/80 via-slate-950/35 to-transparent" />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-5 sm:pt-8 pb-16 sm:pb-24">
          <Link href="/" aria-label="Back to home" className="grid size-11 place-items-center rounded-full bg-white text-slate-900 hover:bg-blue-50">
            <ChevronLeft />
          </Link>
          <h1 className="mt-8 sm:mt-12 text-4xl sm:text-6xl font-bold tracking-tight flex items-center gap-3">
            {title}<Icon className="size-7 sm:size-10" />
          </h1>
          <p className="text-base sm:text-xl mt-2 font-medium">{subtitle}</p>
        </div>
      </div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-8 -mt-9 sm:-mt-12">
        <div className="rounded-3xl bg-white dark:bg-slate-900 shadow-[0_8px_32px_#10327018] p-5 sm:p-8 lg:flex gap-10 items-center justify-between">
          <div className="max-w-2xl">
            <h2 className="text-lg sm:text-2xl tracking-tight font-bold">Planning a trip?</h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-1">{description}</p>
          </div>
          <Link href="/packages" className="mt-4 lg:mt-0 inline-flex items-center gap-3 rounded-full px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold shrink-0">
            Explore packages <ArrowRight size={17}/>
          </Link>
        </div>
        <div className="mt-7 sm:mt-10 flex items-center justify-between gap-3 mb-3 sm:mb-5">
          <h2 className="text-lg sm:text-3xl tracking-tight font-bold">Popular Destinations</h2>
          <Link href="/destinations" className="text-xs sm:text-sm font-semibold text-blue-600 dark:text-blue-300">View all →</Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {popularDestinations.map(({name, image, subtitle}) => (
            <Link key={name} href={`/destinations/${encodeURIComponent(name.toLowerCase())}`}
              className="relative isolate overflow-hidden rounded-2xl flex flex-col justify-end aspect-[1.25] lg:aspect-[.92] bg-slate-800 p-3 sm:p-4 text-white group">
              <Image fill unoptimized alt="" src={image} className="object-cover -z-20 motion-safe:group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 -z-10 bg-linear-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
              <strong className="text-base sm:text-xl">{name}</strong>
              <span className="text-xs">{subtitle}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
