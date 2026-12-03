"use client"

import { useAuth } from "@/lib/auth"

export default function DashboardPage() {
  const { user } = useAuth()

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">
          Welcome back, {user?.name || "User"}. Here's an overview of your digital life.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-4">
            Active Goals
          </h3>
          <div className="text-4xl font-bold text-primary">0</div>
          <p className="mt-2 text-sm text-gray-500">No goals yet</p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-4">
            Progress
          </h3>
          <div className="text-4xl font-bold text-secondary">0%</div>
          <p className="mt-2 text-sm text-gray-500">Keep it up!</p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-4">
            Notifications
          </h3>
          <div className="text-4xl font-bold text-gray-900">0</div>
          <p className="mt-2 text-sm text-gray-500">All caught up</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <button className="flex items-center gap-3 px-4 py-3 bg-primary text-gray-900 rounded-lg hover:bg-primary-dark transition-colors text-sm font-medium">
            <span>🎯</span> Create Goal
          </button>
          <button className="flex items-center gap-3 px-4 py-3 bg-secondary text-gray-900 rounded-lg hover:bg-secondary-dark transition-colors text-sm font-medium">
            <span>📊</span> Log Progress
          </button>
          <button className="flex items-center gap-3 px-4 py-3 bg-neutral text-gray-900 rounded-lg hover:bg-neutral-dark transition-colors text-sm font-medium">
            <span>🔍</span> Explore
          </button>
        </div>
      </div>
    </div>
  )
}