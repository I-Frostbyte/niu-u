"use client"

import { createContext, useContext, useEffect, useState, ReactNode } from "react"

const STORAGE_KEY = "niu-u-rail-collapsed"

interface RailStateContextType {
  collapsed: boolean
  toggleCollapsed: () => void
}

const RailStateContext = createContext<RailStateContextType | undefined>(undefined)

export function RailStateProvider({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored !== null) setCollapsed(stored === "true")
  }, [])

  const toggleCollapsed = () => {
    setCollapsed((prev) => {
      const next = !prev
      localStorage.setItem(STORAGE_KEY, String(next))
      return next
    })
  }

  return (
    <RailStateContext.Provider value={{ collapsed, toggleCollapsed }}>
      {children}
    </RailStateContext.Provider>
  )
}

export function useRailState() {
  const ctx = useContext(RailStateContext)
  if (!ctx) throw new Error("useRailState must be used within RailStateProvider")
  return ctx
}
