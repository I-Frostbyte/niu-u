"use client"

import { useEffect } from "react"
import { usePathname, useRouter } from "next/navigation"
import { PANEL_TABS, TabKey, useDashboardTabs } from "@/lib/dashboard-tabs"
import { useRailState } from "@/lib/rail-state"
import {
  SearchIcon,
  GoalIcon,
  ProgressIcon,
  AchievementIcon,
} from "@/components/icons"

const tabIcons: Record<string, typeof GoalIcon> = {
  goals: GoalIcon,
  progress: ProgressIcon,
  achievements: AchievementIcon,
}

export function TabPanel() {
  const { activeTab, setActiveTab, isDrawerOpen, setDrawerOpen } = useDashboardTabs()
  const { collapsed } = useRailState()
  const pathname = usePathname()
  const router = useRouter()
  const onDashboard = pathname?.startsWith("/dashboard")

  useEffect(() => {
    setDrawerOpen(false)
  }, [pathname, setDrawerOpen])

  const selectTab = (tab: TabKey) => {
    setActiveTab(tab)
    setDrawerOpen(false)
    if (!onDashboard) router.push("/dashboard")
  }

  return (
    <>
      {isDrawerOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          onClick={() => setDrawerOpen(false)}
          aria-hidden="true"
        />
      )}
      <aside
        className={`w-60 shrink-0 bg-secondary/40 dark:bg-gray-800/60 border-r border-black/5 dark:border-white/10 flex flex-col py-6 px-4 gap-6 fixed inset-y-0 ${
          collapsed ? "left-16" : "left-48"
        } z-40 transition-transform duration-200 ease-in-out lg:static lg:translate-x-0 ${
          isDrawerOpen ? "translate-x-0" : "-translate-x-full"
        } lg:z-auto`}
      >
        <div className="relative">
          <SearchIcon className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" />
          <input
            type="search"
            placeholder="Search"
            className="w-full pl-9 pr-3 py-2 rounded-lg bg-surface dark:bg-gray-900 border border-black/10 dark:border-white/10 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <nav className="flex-1 flex flex-col gap-1">
          {PANEL_TABS.map(({ key, label }) => {
            const Icon = tabIcons[key]
            const active = onDashboard && activeTab === key
            return (
              <button
                key={key}
                onClick={() => selectTab(key)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-left ${
                  active
                    ? "bg-surface dark:bg-gray-900 text-primary dark:text-secondary shadow-sm"
                    : "text-gray-600 dark:text-gray-400 hover:bg-surface/70 dark:hover:bg-gray-900/70"
                }`}
              >
                <Icon className="w-5 h-5" />
                {label}
              </button>
            )
          })}
        </nav>
      </aside>
    </>
  )
}
