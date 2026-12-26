import type { Metadata } from "next"
import { connection } from "next/server"
import { auth } from "@/auth"
import { fetchCommunityStories } from "@/lib/communityStories"
import { getAppBaseUrl } from "@/lib/appUrl"
import StoriesFeedClient from "@/components/stories/StoriesFeedClient"

const appUrl = getAppBaseUrl()

export const metadata: Metadata = {
  title: "Travel Stories & Community Feed",
  description:
    "Explore authentic community travel logs, photos, and insider guides. Book handcrafted packages inspired by real travelers.",
  alternates: {
    canonical: `${appUrl}/stories`,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Travelytrips",
    title: "Travel Stories & Community Feed | Travelytrips",
    description:
      "Explore authentic community travel logs, photos, and insider guides. Book handcrafted packages inspired by real travelers.",
    url: `${appUrl}/stories`,
  },
}

export default async function StoriesPage() {
  await connection()
  const session = await auth().catch(() => null)
  const { stories } = await fetchCommunityStories({
    limit: 20,
    sort: "latest",
    currentUserId: session?.user?.id || null,
  })

  return <StoriesFeedClient initialStories={stories} />
}
