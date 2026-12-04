"use client"

import { IconRail } from "@/components/IconRail"
import { TabPanel } from "@/components/TabPanel"
import { BreadcrumbHeader } from "@/components/BreadcrumbHeader"
import { DashboardTabsProvider } from "@/lib/dashboard-tabs"
import { RailStateProvider } from "@/lib/rail-state"

export function DashboardShell({
  children,
  title,
}: {
  children: React.ReactNode
  title?: string
}) {
  return (
    <RailStateProvider>
      <DashboardTabsProvider>
        <div className="min-h-screen bg-surface dark:bg-gray-900 flex">
          <IconRail />
          <TabPanel />
          <main className="flex-1 min-w-0 flex flex-col">
            <BreadcrumbHeader title={title} />
            <div className="flex-1 p-8 overflow-y-auto">{children}</div>
          </main>
        </div>
      </DashboardTabsProvider>
    </RailStateProvider>
  )
}
