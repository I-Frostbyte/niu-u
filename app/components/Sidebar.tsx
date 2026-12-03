"use client"

import Link from "next/link"

export function Sidebar() {
  return (
    <aside className="fixed left-0 top-16 bottom-0 w-64 bg-white border-r border-gray-200 z-40 flex flex-col">
      <div className="p-6 border-b border-gray-100">
        <h2 className="font-bold text-lg text-gray-900">Navigation</h2>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        <Link
          href="/dashboard"
          className="flex items-center gap-3 px-4 py-3 bg-primary text-gray-900 rounded-lg font-medium"
        >
          <span className="w-5 h-5">📊</span>
          Dashboard
        </Link>
        <Link
          href="/profile"
          className="flex items-center gap-3 px-4 py-3 text-gray-600 rounded-lg font-medium hover:bg-neutral hover:text-gray-900 transition-colors"
        >
          <span className="w-5 h-5">👤</span>
          Profile
        </Link>
      </nav>
      <div className="p-6 border-t border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-neutral flex items-center justify-center text-gray-900 font-bold">
            ?
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-900">Niu-U</p>
            <p className="text-xs text-gray-500">v0.1.0</p>
          </div>
        </div>
      </div>
    </aside>
  )
}