"use client"

import { useEffect, useState } from "react"
import { SunIcon, MoonIcon } from "@/components/icons"

export function ThemeToggle({ collapsed = true }: { collapsed?: boolean }) {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem("niu-u-theme")
    const prefersDark = stored === "dark"
    setIsDark(prefersDark)
    document.documentElement.classList.toggle("dark", prefersDark)
  }, [])

  const toggle = () => {
    const next = !isDark
    setIsDark(next)
    document.documentElement.classList.toggle("dark", next)
    localStorage.setItem("niu-u-theme", next ? "dark" : "light")
  }

  return (
    <button
      onClick={toggle}
      aria-label="Toggle dark mode"
      className={`rounded-full flex items-center transition-colors text-secondary hover:bg-primary-dark ${
        collapsed ? "w-10 h-10 justify-center" : "w-full h-10 justify-start gap-3 px-3 rounded-xl"
      }`}
    >
      {isDark ? <MoonIcon className="w-5 h-5 shrink-0" /> : <SunIcon className="w-5 h-5 shrink-0" />}
      {!collapsed && <span className="text-sm font-medium">{isDark ? "Dark mode" : "Light mode"}</span>}
    </button>
  )
}
