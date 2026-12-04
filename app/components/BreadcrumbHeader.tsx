"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { TABS, useDashboardTabs } from "@/lib/dashboard-tabs"
import { BellIcon, ProfileIcon, MenuIcon } from "@/components/icons"

export function BreadcrumbHeader({ title }: { title?: string }) {
  const { activeTab, setActiveTab, isDrawerOpen, setDrawerOpen } = useDashboardTabs()
  const pathname = usePathname()
  const router = useRouter()
  const onDashboard = pathname?.startsWith("/dashboard")

  const label = title ?? TABS.find((t) => t.key === activeTab)?.label ?? "Dashboard"

  const goToNotifications = () => {
    setActiveTab("notifications")
    if (!onDashboard) router.push("/dashboard")
  }

  return (
    <header className="flex items-center justify-between px-4 lg:px-8 py-5 border-b border-black/5 dark:border-white/10">
      <div className="flex items-center gap-3 text-lg">
        <button
          onClick={() => setDrawerOpen(!isDrawerOpen)}
          aria-label="Toggle navigation"
          className="lg:hidden w-9 h-9 rounded-full flex items-center justify-center bg-surface dark:bg-gray-900 border border-black/10 dark:border-white/10 text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-secondary transition-colors shrink-0"
        >
          <MenuIcon className="w-5 h-5" />
        </button>
        <span className="text-gray-400 dark:text-gray-500">Niu-U</span>{" "}
        <span className="text-gray-300 dark:text-gray-600">/</span>{" "}
        <span className="font-semibold text-gray-900 dark:text-gray-100">{label}</span>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={goToNotifications}
          aria-label="Notifications"
          className="w-10 h-10 rounded-full flex items-center justify-center bg-surface dark:bg-gray-900 border border-black/10 dark:border-white/10 text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-secondary transition-colors"
        >
          <BellIcon className="w-5 h-5" />
        </button>
        <Link
          href="/profile"
          aria-label="Profile"
          className="w-10 h-10 rounded-full flex items-center justify-center bg-surface dark:bg-gray-900 border border-black/10 dark:border-white/10 text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-secondary transition-colors"
        >
          <ProfileIcon className="w-5 h-5" />
        </Link>
      </div>
    </header>
  )
}
