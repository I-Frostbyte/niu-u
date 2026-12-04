"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { TABS, useDashboardTabs } from "@/lib/dashboard-tabs"
import { BellIcon, ProfileIcon } from "@/components/icons"

export function BreadcrumbHeader({ title }: { title?: string }) {
  const { activeTab, setActiveTab } = useDashboardTabs()
  const pathname = usePathname()
  const router = useRouter()
  const onDashboard = pathname?.startsWith("/dashboard")

  const label = title ?? TABS.find((t) => t.key === activeTab)?.label ?? "Dashboard"

  const goToNotifications = () => {
    setActiveTab("notifications")
    if (!onDashboard) router.push("/dashboard")
  }

  return (
    <header className="flex items-center justify-between px-8 py-5 border-b border-black/5">
      <div className="text-lg">
        <span className="text-gray-400">Niu-U</span>{" "}
        <span className="text-gray-300">/</span>{" "}
        <span className="font-semibold text-gray-900">{label}</span>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={goToNotifications}
          aria-label="Notifications"
          className="w-10 h-10 rounded-full flex items-center justify-center bg-surface border border-black/10 text-gray-600 hover:text-primary transition-colors"
        >
          <BellIcon className="w-5 h-5" />
        </button>
        <Link
          href="/profile"
          aria-label="Profile"
          className="w-10 h-10 rounded-full flex items-center justify-center bg-surface border border-black/10 text-gray-600 hover:text-primary transition-colors"
        >
          <ProfileIcon className="w-5 h-5" />
        </Link>
      </div>
    </header>
  )
}
