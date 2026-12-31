import { Suspense } from "react"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { connection } from "next/server"
import { ArrowRight, ChevronLeft, MapPin, Star, CalendarDays, Plane, BriefcaseBusiness, Compass, Palmtree, Waves, Landmark, Camera, Utensils } from "lucide-react"
import { prisma } from "@/lib/prisma"
import SavedDestination from "@/components/SavedDestination"
import { guides } from "../guides"
import { SaveTrip, Share } from "./Actions"

const goaSpots = [
  ["Baga Beach", "popular-destination/baga", "2020/04/banner-baga-1"],
  ["Basilica of Bom Jesus", "church/basilica-of-bom-jesus", "2021/09/basilica-of-bom-jesus"],
  ["Fort Aguada", "fort/fort-aguada", "2021/10/Aguada-Fort-Goa"],
  ["Dudhsagar Falls", "water-bodies/dudhsagar-falls", "2021/09/Dudhsagar-Waterfall-min"],
]
const highlights = [
  ["Beaches", Palmtree], ["Water sports", Waves], ["Heritage", Landmark], ["Photography", Camera], ["Goan cuisine", Utensils],
] as const

const ideas: Record<string, string> = {
  manali: "Walk through the cedar woods around Hadimba Temple, explore Old Manali and set aside a day for the mountain views in Solang Valley.",
  jaipur: "Start at the honey-coloured walls of Amber Fort, then wander the pink lanes around Hawa Mahal and the workshops of Johari Bazaar.",
  kerala: "Pair a quiet morning on the backwaters of Alappuzha with a few days among the tea gardens of Munnar.",
  kashmir: "Take a shikara across Dal Lake, walk the Mughal gardens of Srinagar and explore the meadows around Gulmarg.",
  bali: "Explore the rice terraces around Ubud, then head south for cliffside temples and sunset along the coast.",
  rishikesh: "Follow the Ganges past riverside cafés and footbridges, then join the evening aarti at Triveni Ghat.",
  maldives: "Choose a local island or a resort as your base for reef snorkelling and long afternoons by the lagoon.",
  santorini: "Follow the caldera trail from Fira towards Oia for views of whitewashed villages and the Aegean Sea.",
  "swiss alps": "Link mountain villages by scenic train and break up the journey with lakeside walks and cable car rides.",
}

type Props = { params: Promise<{ slug: string }> }

async function Detail({ params }: Props) {
  await connection()
  const { slug: encoded } = await params
  let slug: string
  try { slug = decodeURIComponent(encoded).toLowerCase() } catch { notFound() }
  const guide = guides.find(g => g.destination.toLowerCase() === slug)
  const trips = await prisma.package.findMany({
    where: { destination: { equals: slug, mode: "insensitive" }, isActive: true, deletedAt: null,
      moderationStatus: "APPROVED", provider: { status: "VERIFIED" } },
    select: { id: true, slug: true, title: true, destination: true, country: true, images: true,
      description: true, pricePerPerson: true, durationDays: true, inclusions: true,
      avgRating: true, totalReviews: true, category: true },
    orderBy: { totalReviews: "desc" }, take: 6,
  }).catch(error => {
    if (!guide) throw error
    return null
  })
  const first = trips?.[0]
  if (!first && !guide) notFound()
  const name = guide?.destination ?? first!.destination
  const image = guide?.image.replace("w=800", "w=1800") || first?.images[0]
  const goa = slug === "goa"
  const search = "/packages?search=" + encodeURIComponent(name)
  const facts = goa ? [
    [CalendarDays, "Best time", "Nov – Feb"], [Palmtree, "Coast", "Arabian Sea"],
    [Plane, "Airports", "GOI · GOX"], [Compass, "Capital", "Panaji"],
  ] as const : [
    [MapPin, "Country", guide?.country ?? first?.country],
    [Compass, "Destination", name],
    [CalendarDays, "Trip lengths", trips?.length ? [...new Set(trips.map(t => t.durationDays))].join(" / ") + " days" : "Flexible"],
    [BriefcaseBusiness, "From", trips?.length ? "₹" + Math.min(...trips.map(t => Number(t.pricePerPerson))).toLocaleString("en-IN") : "Check dates"],
  ] as const
  const heading = "font-sans text-xl sm:text-2xl font-bold tracking-tight flex items-center gap-2"
  const cta = "inline-flex items-center justify-center gap-1 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm px-3 sm:px-5 py-2.5 font-bold"
  return <main className="mx-auto max-w-7xl sm:px-6 sm:pt-5 pb-12 text-[var(--text)]">
    <section className="relative isolate flex min-h-68 sm:min-h-92 flex-col justify-between bg-sky-900 p-4 sm:p-9 pb-14 sm:pb-20 text-white sm:rounded-3xl overflow-hidden">
      {image && <Image src={image} alt="" fill unoptimized loading="eager" className="-z-20 object-cover" />}
      <div className="absolute inset-0 -z-10 bg-linear-to-tr from-slate-950/90 via-slate-950/20 to-transparent" />
      <div className="flex gap-2">
        <Link aria-label="All destinations" href="/destinations" className="mr-auto grid place-items-center size-9 sm:size-11 rounded-full bg-white text-slate-900"><ChevronLeft /></Link>
        <SavedDestination name={name} /><Share />
      </div>
      <div>
        <h1 className="font-sans font-bold text-4xl sm:text-6xl tracking-tight">{name}</h1>
        {goa && <p className="text-lg sm:text-2xl font-medium mt-1">Beach paradise, always</p>}
        <p className="mt-2 flex items-center gap-2 text-sm"><MapPin size={16} />{name}, {guide?.country ?? first?.country}</p>
      </div>
    </section>
    <div className="mx-3 sm:mx-7">
      <div className="relative -mt-9 sm:-mt-12 grid grid-cols-4 divide-x divide-[var(--border)] rounded-2xl bg-[var(--surface)] py-3 sm:py-5 shadow-[0_8px_28px_#12397618]">
        {facts.map(([Icon,label,value]) => <div key={label} className="text-center px-1 text-[10px] sm:text-sm wrap-anywhere">
          <Icon className="mx-auto text-blue-600 mb-1 size-5 sm:size-6" />{label}<strong className="block">{value}</strong>
        </div>)}
      </div>
      <div className="grid lg:grid-cols-[1.15fr_1fr] gap-6 lg:gap-10 mt-6 sm:mt-9">
        <div>
          <h2 className={heading}>About {name}</h2>
          <p className="mt-2 text-sm sm:text-base text-[var(--text-secondary)]">{goa ? "Spend the morning on the sands of Baga, explore the churches of Old Goa and watch the sun set over the Arabian Sea." : ideas[slug] ?? first?.description}</p>
          {goa && <>
            <details className="mt-2 text-sm"><summary className="text-blue-600 font-bold cursor-pointer">Read more</summary>
              <p className="mt-2">For a quieter afternoon, wander through the colourful lanes of Fontainhas in Panaji. Try a Goan fish curry before heading to the ramparts of Fort Aguada for views across the Mandovi estuary.</p>
            </details>
            <h2 className={heading + " mt-6 mb-3"}><Star className="fill-amber-400 text-amber-400" />Top attractions</h2>
            <div className="grid grid-cols-4 gap-2">
              {goaSpots.map(([label,path,photo]) => <a key={label} href={`https://goa-tourism.com/${path}/`} target="_blank" rel="noopener noreferrer"
                className="relative isolate rounded-xl overflow-hidden flex items-end aspect-[3/4] sm:aspect-square bg-blue-900 p-1.5 sm:p-3 hover:brightness-110">
                <Image fill unoptimized alt="" src={`https://goa-tourism.com/wp-content/uploads/${photo}.jpg`} className="object-cover -z-20" />
                <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/90 to-transparent" />
                <span className="font-bold text-white text-[11px] sm:text-sm leading-tight wrap-anywhere">{label}</span>
              </a>)}
            </div>
          </>}
        </div>
        <section>
          <div className="flex justify-between items-center gap-1 mb-3">
            <h2 className={heading}><BriefcaseBusiness className="text-blue-600 size-5" />Popular packages</h2>
            <Link href={search} className="text-blue-600 text-xs sm:text-sm font-bold">View all →</Link>
          </div>
          <div className="grid gap-3">
            {trips?.map(t => {
              const price = Number(t.pricePerPerson)
              const photo = t.images[0] || image
              return <article key={t.id} className="flex rounded-2xl bg-[var(--surface)] shadow-sm border border-[var(--border)] overflow-hidden">
                <div className="relative w-[32%] bg-sky-100">{photo && <Image fill unoptimized src={photo} alt="" className="object-cover" />}</div>
                <div className="flex-1 min-w-0 p-3">
                  <div className="flex justify-between items-start">
                    <Link href={`/packages/${t.slug}`} className="font-bold sm:text-lg leading-tight hover:text-blue-600">{t.title}</Link>
                    <SaveTrip trip={{ id:t.id, title:t.title, slug:t.slug, image:photo ?? "", destination:name, durationDays:t.durationDays, pricePerPerson:price, avgRating:Number(t.avgRating) }} />
                  </div>
                  <p className="text-xs line-clamp-2">{t.durationDays}D / {t.durationDays-1}N · {t.inclusions.slice(0,2).join(" + ") || t.category}</p>
                  {t.totalReviews > 0 && <p className="mt-1 text-xs"><span className="text-amber-500">★</span> {Number(t.avgRating).toFixed(1)} ({t.totalReviews} reviews)</p>}
                  <div className="mt-2 flex flex-wrap gap-2 justify-between items-center">
                    <strong>₹{price.toLocaleString("en-IN")} <small className="block font-normal text-xs">per person</small></strong>
                    <Link className={cta} href={`/packages/${t.slug}/book`}>Book now <ArrowRight size={14} /></Link>
                  </div>
                </div>
              </article>
            })}
            {!trips?.length && <p className="rounded-2xl p-5 bg-[var(--surface)] border border-[var(--border)] text-sm">{trips ? "No packages listed here yet." : "Packages are temporarily unavailable."} <Link className="text-blue-600 font-bold" href="/packages">Browse all trips →</Link></p>}
          </div>
        </section>
      </div>
      {goa && <section className="mt-6">
        <h2 className={heading}>Travel highlights</h2>
        <div className="grid grid-cols-5 mt-3 gap-1 sm:gap-3">{highlights.map(([label,Icon],i) =>
          <div key={label} className={`rounded-xl py-3 text-center text-[11px] sm:text-sm font-semibold text-slate-900 ${["bg-blue-50","bg-teal-50","bg-orange-50","bg-violet-50","bg-amber-50"][i]}`}><Icon className="mx-auto mb-1 text-blue-600" size={20} />{label}</div>)}</div>
      </section>}
      <div className="mt-6 flex items-center justify-between gap-3 rounded-2xl bg-linear-to-r from-blue-50 to-blue-200 p-4 sm:p-7 text-slate-900">
        <strong className="sm:text-xl">Ready for {name}?</strong><Link href={search} className={cta}>Explore packages <ArrowRight size={15} /></Link>
      </div>
    </div>
  </main>
}

export default function DestinationPage(props: Props) {
  return <Suspense fallback={<div role="status" className="py-24 text-center">Loading destination…</div>}><Detail {...props} /></Suspense>
}
