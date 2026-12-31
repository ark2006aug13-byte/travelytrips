"use client"

import React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useSession } from "next-auth/react"
import { Home, Compass, Heart, BriefcaseBusiness, User } from "lucide-react"

export default function MobileBottomNav() {
  const pathname = usePathname()
  const { data: session } = useSession()

  // Hide on auth pages, admin/provider backoffice, or package detail routes (/packages/[slug])
  const isPackageDetailPage = /^\/packages\/[^/]+(\/.*)?$/.test(pathname ?? "")

  const isExcludedPage =
    pathname?.startsWith("/login") ||
    pathname?.startsWith("/signup") ||
    pathname?.startsWith("/phone-login") ||
    pathname?.startsWith("/forgot-password") ||
    pathname?.startsWith("/reset-password") ||
    pathname?.startsWith("/admin") ||
    pathname?.startsWith("/provider") ||
    isPackageDetailPage

  if (isExcludedPage) return null

  const navItems = [
    { label: "Home", href: "/", icon: Home, isActive: pathname === "/" },
    { label: "Explore", href: "/destinations", icon: Compass, isActive: /^\/(packages|destinations)/.test(pathname) },
    { label: "Saved", href: "/wishlist", icon: Heart, isActive: pathname === "/wishlist" },
    { label: "My Trips", href: "/bookings", icon: BriefcaseBusiness, isActive: pathname.startsWith("/bookings") },
    { label: "Account", href: session?.user ? "/account" : "/login", icon: User, isActive: /^\/(account|dashboard|profile)/.test(pathname) },
  ]

  const renderTab = (item: (typeof navItems)[number]) => {
    const Icon = item.icon
    return (
      <Link
        key={item.label}
        href={item.href}
        aria-label={item.label}
        aria-current={item.isActive ? "page" : undefined}
        className={`flex-1 min-h-[44px] min-w-[44px] flex flex-col items-center justify-center gap-0.5 rounded-xl py-1 px-1 transition-colors cursor-pointer relative active:scale-95 ${
          item.isActive
            ? "text-blue-600 dark:text-blue-400 font-semibold"
            : "text-slate-700 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 font-medium"
        }`}
      >
        {item.isActive && (
          <span className="absolute -bottom-1 w-9 h-0.5 rounded-full bg-blue-600 dark:bg-blue-400" />
        )}
        <Icon className="w-5 h-5 stroke-[2]" />
        <span className="text-[11px] leading-tight">{item.label}</span>
      </Link>
    )
  }

  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="fixed bottom-0 inset-x-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg border-t border-slate-200 dark:border-slate-800 z-50 px-4 py-2 rounded-t-2xl flex justify-around items-center pb-safe md:hidden shadow-[0_-4px_24px_rgba(15,23,42,0.06)] dark:shadow-[0_-4px_24px_rgba(0,0,0,0.3)]"
    >
      {navItems.map(renderTab)}

    </nav>
  )
}
