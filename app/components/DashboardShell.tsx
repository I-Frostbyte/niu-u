"use client"

import { IconRail } from "@/components/IconRail"
import { TabPanel } from "@/components/TabPanel"
import { BreadcrumbHeader } from "@/components/BreadcrumbHeader"
import { DashboardTabsProvider } from "@/lib/dashboard-tabs"

export function DashboardShell({
  children,
  title,
}: {
  children: React.ReactNode
  title?: string
}) {
  return (
    <DashboardTabsProvider>
      <div className="min-h-screen bg-neutral p-4">
        <div className="max-w-[1600px] mx-auto bg-surface rounded-2xl shadow-xl overflow-hidden flex min-h-[calc(100vh-2rem)]">
          <IconRail />
          <TabPanel />
          <main className="flex-1 min-w-0 flex flex-col">
            <BreadcrumbHeader title={title} />
            <div className="flex-1 p-8 overflow-y-auto">{children}</div>
          </main>
        </div>
      </div>
    </DashboardTabsProvider>
  )
}
