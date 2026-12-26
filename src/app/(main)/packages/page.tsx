import type { Metadata } from "next"
import { Suspense } from "react"
import { connection } from "next/server"
import { prisma } from "@/lib/prisma"
import { getAppBaseUrl } from "@/lib/appUrl"
import { packages as fallbackPackages } from "@/data/packages"
import type { CatalogPackage } from "@/lib/packageDisplay"
import PackagesCatalogClient from "./PackagesCatalogClient"

interface PackagesPageProps {
  searchParams: Promise<{
    search?: string
    destination?: string
    category?: string
  }>
}

export async function generateMetadata({
  searchParams,
}: PackagesPageProps): Promise<Metadata> {
  const params = await searchParams
  const destination = params.destination?.trim() || params.search?.trim()
  const category = params.category?.trim()
  const baseUrl = getAppBaseUrl()

  let title = "Holiday Packages & Curated Tours | Travelytrips"
  let description =
    "Explore verified multi-day holiday packages, weekend getaways, honeymoon specials, and adventure tours with transparent pricing on Travelytrips."

  if (destination) {
    title = `${destination} Holiday Packages & Tours | Travelytrips`
    description = `Browse verified ${destination} tour packages with curated stays, transfers, and transparent pricing on Travelytrips.`
  } else if (category && category.toLowerCase() !== "all") {
    const label = category.charAt(0).toUpperCase() + category.slice(1).toLowerCase()
    title = `${label} Holiday Packages | Travelytrips`
    description = `Discover verified ${label.toLowerCase()} tour packages and curated itineraries across top destinations on Travelytrips.`
  }

  return {
    title,
    description,
    alternates: {
      canonical: "/packages",
    },
    openGraph: {
      title,
      description,
      url: `${baseUrl}/packages`,
      type: "website",
    },
  }
}

async function getInitialCatalogPackages(): Promise<CatalogPackage[]> {
  try {
    const dbPackages = await prisma.package.findMany({
      where: {
        isActive: true,
        deletedAt: null,
        moderationStatus: "APPROVED",
        provider: { status: "VERIFIED" },
      },
      include: {
        provider: {
          select: {
            businessName: true,
            status: true,
          },
        },
      },
      orderBy: [{ avgRating: "desc" }, { totalReviews: "desc" }],
      take: 50,
    })

    if (dbPackages.length === 0) {
      return fallbackPackages
    }

    return dbPackages.map((pkg) => ({
      id: pkg.id,
      title: pkg.title,
      slug: pkg.slug,
      description: pkg.description,
      destination: pkg.destination,
      country: pkg.country,
      category: pkg.category,
      durationDays: pkg.durationDays,
      pricePerPerson: Number(pkg.pricePerPerson),
      images: pkg.images,
      inclusions: pkg.inclusions,
      exclusions: pkg.exclusions,
      maxTravelers: pkg.maxTravelers,
      avgRating: Number(pkg.avgRating),
      totalReviews: pkg.totalReviews,
      createdAt: pkg.createdAt.toISOString(),
      provider: pkg.provider
        ? {
            businessName: pkg.provider.businessName,
            status: pkg.provider.status,
          }
        : null,
    }))
  } catch (error) {
    console.error("Failed to fetch initial packages on SSR, using fallback:", error)
    return fallbackPackages
  }
}

async function PackagesCatalogLoader() {
  await connection()
  const initialPackages = await getInitialCatalogPackages()
  return <PackagesCatalogClient initialPackages={initialPackages} />
}

export default function PackagesPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <PackagesCatalogLoader />
    </Suspense>
  )
}
