"use client"

import { Navbar } from "@/components/Navbar"
import { Sidebar } from "@/components/Sidebar"

export function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-neutral">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8 md:pl-64">
          {children}
        </main>
      </div>
    </div>
  )
}