import ThemeProvider from "@/components/ThemeProvider"
import type { Metadata } from "next"
import { Playfair_Display } from "next/font/google"
import "./globals.css"
import { SessionProvider } from "next-auth/react"
import { CartWishlistProvider } from "@/context/CartWishlistContext"
import Navbar from "@/components/layout/Navbar"
import MobileBottomNav from "@/components/layout/MobileBottomNav"
import AiPlannerDrawer from "@/components/layout/AiPlannerDrawer"
import LockPriceModal from "@/components/ui/LockPriceModal"
import ChatWidget from "@/components/ChatWidget"
import { getAppBaseUrl } from "@/lib/appUrl"

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
})

const appUrl = getAppBaseUrl()

export const metadata: Metadata = {
  metadataBase: new URL(appUrl),
  title: {
    default: "Travelytrips — Discover Your Next Adventure",
    template: "%s | Travelytrips",
  },
  description: "Book curated travel packages from trusted providers across India and beyond.",
  alternates: {
    canonical: "./",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Travelytrips",
    title: "Travelytrips — Discover Your Next Adventure",
    description: "Book curated travel packages from trusted providers across India and beyond.",
    url: appUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: "Travelytrips — Discover Your Next Adventure",
    description: "Book curated travel packages from trusted providers across India and beyond.",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/logo-icon.png",
    apple: "/logo-icon.png",
  },
}

export const unstable_instant = false

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${playfair.variable} antialiased overflow-x-clip w-full max-w-full pb-28 md:pb-0`}>
        <ThemeProvider>
          <SessionProvider>
            <CartWishlistProvider>
              <Navbar />
              {children}
              <MobileBottomNav />
              <AiPlannerDrawer />
              <LockPriceModal />
              <ChatWidget />
            </CartWishlistProvider>
          </SessionProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
