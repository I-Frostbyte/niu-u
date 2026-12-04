"use client"

import { createContext, useContext, useState, ReactNode } from "react"

export type TabKey = "goals" | "progress" | "achievements" | "notifications" | "discovery"

export interface TabDef {
  key: TabKey
  label: string
}

export const TABS: TabDef[] = [
  { key: "goals", label: "Goals" },
  { key: "progress", label: "Progress" },
  { key: "achievements", label: "Achievements" },
  { key: "notifications", label: "Notifications" },
  { key: "discovery", label: "Discovery" },
]

// Notifications and Discovery live in the outer icon rail, not the inner tab panel.
export const PANEL_TABS: TabDef[] = TABS.filter(
  (tab) => tab.key !== "notifications" && tab.key !== "discovery"
)

interface DashboardTabsContextType {
  activeTab: TabKey
  setActiveTab: (tab: TabKey) => void
  isDrawerOpen: boolean
  setDrawerOpen: (open: boolean) => void
}

const DashboardTabsContext = createContext<DashboardTabsContextType | undefined>(undefined)

export function DashboardTabsProvider({ children }: { children: ReactNode }) {
  const [activeTab, setActiveTab] = useState<TabKey>("goals")
  const [isDrawerOpen, setDrawerOpen] = useState(false)

  return (
    <DashboardTabsContext.Provider value={{ activeTab, setActiveTab, isDrawerOpen, setDrawerOpen }}>
      {children}
    </DashboardTabsContext.Provider>
  )
}

export function useDashboardTabs() {
  const ctx = useContext(DashboardTabsContext)
  if (!ctx) throw new Error("useDashboardTabs must be used within DashboardTabsProvider")
  return ctx
}
