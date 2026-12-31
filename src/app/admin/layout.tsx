import portal from "@/components/admin/Portal.module.css"
import { auth } from "@/auth"
import { redirect } from "next/navigation"
import AdminTopBar from "@/components/admin/AdminTopBar"
import AdminSidebar from "@/components/admin/AdminSidebar"
import { isAdminRole } from "@/lib/authRoles"
import { prisma } from "@/lib/prisma"

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth()
  if (!session?.user?.id) redirect("/login?callbackUrl=/admin/overview")

  if (!isAdminRole(session.user.role)) {
    redirect("/")
  }

  let sidebarCounts = {
    bookings: 0,
    packages: 0,
    providers: 0,
    users: 0,
    stories: 0,
  }

  try {
    const [
      pendingPackages,
      totalPackages,
      pendingProviders,
      totalUsers,
      pendingStories,
      totalBookings,
    ] = await Promise.all([
      prisma.package.count({
        where: {
          deletedAt: null,
          OR: [{ isActive: false }, { moderationStatus: "PENDING_REVIEW" }],
        },
      }),
      prisma.package.count({ where: { deletedAt: null } }),
      prisma.provider.count({ where: { status: "PENDING" } }),
      prisma.user.count({ where: { deletedAt: null } }),
      prisma.story.count({ where: { isActive: false } }),
      prisma.booking.count(),
    ])

    sidebarCounts = {
      bookings: totalBookings,
      packages: pendingPackages > 0 ? pendingPackages : totalPackages,
      providers: pendingProviders,
      users: totalUsers,
      stories: pendingStories,
    }
  } catch (error) {
    console.error("AdminLayout sidebar counts error:", error)
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] flex flex-col font-sans antialiased text-[var(--text)] selection:bg-[var(--accent)] selection:text-white">
      {/* ── DEDICATED ADMIN TOP BAR (60px Sticky Header) ── */}
      <AdminTopBar user={session.user} />

      <div className="flex flex-col md:flex-row flex-1 relative">
        {/* ── FIXED LEFT SIDEBAR (240px) & MOBILE RESPONSIVE STRIP ── */}
        <AdminSidebar counts={sidebarCounts} />

        {/* ── MAIN CONTENT CONTAINER (High-craft Enterprise Surface) ── */}
        <main className={`${portal.workspace} min-w-0 flex-1 bg-linear-to-b from-blue-50/80 to-transparent to-[18rem] dark:from-blue-950/25 md:ml-[240px] p-4 sm:p-6 lg:p-8 min-h-[calc(100vh-60px)] bg-[var(--bg)]`}>
          {children}
        </main>
      </div>
    </div>
  )
}
