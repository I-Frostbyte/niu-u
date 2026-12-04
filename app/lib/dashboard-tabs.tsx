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

interface DashboardTabsContextType {
  activeTab: TabKey
  setActiveTab: (tab: TabKey) => void
}

const DashboardTabsContext = createContext<DashboardTabsContextType | undefined>(undefined)

export function DashboardTabsProvider({ children }: { children: ReactNode }) {
  const [activeTab, setActiveTab] = useState<TabKey>("goals")

  return (
    <DashboardTabsContext.Provider value={{ activeTab, setActiveTab }}>
      {children}
    </DashboardTabsContext.Provider>
  )
}

export function useDashboardTabs() {
  const ctx = useContext(DashboardTabsContext)
  if (!ctx) throw new Error("useDashboardTabs must be used within DashboardTabsProvider")
  return ctx
}
