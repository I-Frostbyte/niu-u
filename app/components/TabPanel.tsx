"use client"

import { usePathname, useRouter } from "next/navigation"
import { TABS, TabKey, useDashboardTabs } from "@/lib/dashboard-tabs"
import {
  SearchIcon,
  GoalIcon,
  ProgressIcon,
  AchievementIcon,
  NotificationIcon,
  DiscoveryIcon,
} from "@/components/icons"

const tabIcons: Record<TabKey, typeof GoalIcon> = {
  goals: GoalIcon,
  progress: ProgressIcon,
  achievements: AchievementIcon,
  notifications: NotificationIcon,
  discovery: DiscoveryIcon,
}

export function TabPanel() {
  const { activeTab, setActiveTab } = useDashboardTabs()
  const pathname = usePathname()
  const router = useRouter()
  const onDashboard = pathname?.startsWith("/dashboard")

  const selectTab = (tab: TabKey) => {
    setActiveTab(tab)
    if (!onDashboard) router.push("/dashboard")
  }

  return (
    <aside className="w-60 shrink-0 bg-secondary/40 border-r border-black/5 flex flex-col py-6 px-4 gap-6">
      <div className="relative">
        <SearchIcon className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="search"
          placeholder="Search"
          className="w-full pl-9 pr-3 py-2 rounded-lg bg-surface border border-black/10 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      <nav className="flex-1 flex flex-col gap-1">
        {TABS.map(({ key, label }) => {
          const Icon = tabIcons[key]
          const active = onDashboard && activeTab === key
          return (
            <button
              key={key}
              onClick={() => selectTab(key)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-left ${
                active
                  ? "bg-surface text-primary shadow-sm"
                  : "text-gray-600 hover:bg-surface/70"
              }`}
            >
              <Icon className="w-5 h-5" />
              {label}
            </button>
          )
        })}
      </nav>
    </aside>
  )
}
