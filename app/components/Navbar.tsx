"use client"

import Link from "next/link"
import { useAuth } from "@/lib/auth"

export function Navbar() {
  const { user, logout } = useAuth()

  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-200 z-50 flex items-center justify-between px-6">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-gray-900 font-bold">
          N
        </div>
        <Link href="/dashboard" className="font-bold text-xl tracking-tight text-gray-900">
          Niu-U
        </Link>
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden md:flex items-center gap-4 text-sm font-medium">
          <Link href="/dashboard" className="text-gray-600 hover:text-primary transition-colors">
            Dashboard
          </Link>
          <Link href="/profile" className="text-gray-600 hover:text-primary transition-colors">
            Profile
          </Link>
        </div>

        {user ? (
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-600">{user.name}</span>
            <button
              onClick={logout}
              className="px-4 py-2 bg-secondary text-gray-900 rounded-lg text-sm font-medium hover:bg-secondary-dark transition-colors"
            >
              Sign Out
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-primary transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="px-4 py-2 bg-primary text-gray-900 rounded-lg text-sm font-medium hover:bg-primary-dark transition-colors"
            >
              Create Account
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}