"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  LogoIcon,
  DashboardIcon,
  ProfileIcon,
  NotificationIcon,
  DiscoveryIcon,
  ChevronIcon,
} from "@/components/icons"
import { ThemeToggle } from "@/components/ThemeToggle"
import { useDashboardTabs } from "@/lib/dashboard-tabs"
import { useRailState } from "@/lib/rail-state"

const railLinks = [
  { href: "/dashboard", label: "Dashboard", Icon: DashboardIcon },
  { href: "/profile", label: "Profile", Icon: ProfileIcon },
]

export function IconRail() {
  const pathname = usePathname()
  const router = useRouter()
  const { activeTab, setActiveTab } = useDashboardTabs()
  const { collapsed, toggleCollapsed } = useRailState()
  const onDashboard = !!pathname?.startsWith("/dashboard")

  const goToTab = (tab: "notifications" | "discovery") => {
    setActiveTab(tab)
    if (!onDashboard) router.push("/dashboard")
  }

  const itemClass = (active: boolean) =>
    `rounded-xl flex items-center transition-colors shrink-0 ${
      collapsed ? "w-10 h-10 justify-center" : "w-full h-10 justify-start gap-3 px-3"
    } ${active ? "bg-accent text-primary" : "text-secondary hover:bg-primary-dark"}`

  return (
    <aside
      className={`shrink-0 bg-primary flex flex-col py-6 gap-6 transition-[width] duration-200 ease-in-out ${
        collapsed ? "w-16 items-center" : "w-48 items-stretch px-3"
      }`}
    >
      <div className={`flex items-center ${collapsed ? "justify-center" : "gap-3 px-1"}`}>
        <div className="w-9 h-9 rounded-full bg-accent flex items-center justify-center text-primary shrink-0">
          <LogoIcon className="w-5 h-5" />
        </div>
        {!collapsed && <span className="text-secondary font-semibold text-sm">Niu-U</span>}
      </div>

      <nav className="flex-1 flex flex-col gap-3 mt-4 w-full">
        {railLinks.map(({ href, label, Icon }) => {
          const active = !!pathname?.startsWith(href)
          return (
            <Link key={href} href={href} aria-label={label} className={itemClass(active)}>
              <Icon className="w-5 h-5 shrink-0" />
              {!collapsed && <span className="text-sm font-medium">{label}</span>}
            </Link>
          )
        })}

        <button
          type="button"
          onClick={() => goToTab("notifications")}
          aria-label="Notifications"
          className={itemClass(onDashboard && activeTab === "notifications")}
        >
          <NotificationIcon className="w-5 h-5 shrink-0" />
          {!collapsed && <span className="text-sm font-medium">Notifications</span>}
        </button>

        <button
          type="button"
          onClick={() => goToTab("discovery")}
          aria-label="Discovery"
          className={itemClass(onDashboard && activeTab === "discovery")}
        >
          <DiscoveryIcon className="w-5 h-5 shrink-0" />
          {!collapsed && <span className="text-sm font-medium">Discovery</span>}
        </button>
      </nav>

      <button
        type="button"
        onClick={toggleCollapsed}
        aria-label={collapsed ? "Expand navigation" : "Collapse navigation"}
        className={itemClass(false)}
      >
        <ChevronIcon className={`w-5 h-5 shrink-0 transition-transform ${collapsed ? "" : "rotate-180"}`} />
        {!collapsed && <span className="text-sm font-medium">Collapse</span>}
      </button>

      <ThemeToggle collapsed={collapsed} />
    </aside>
  )
}
