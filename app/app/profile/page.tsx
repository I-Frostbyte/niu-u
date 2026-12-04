"use client"

import { useAuth } from "@/lib/auth"
import Link from "next/link"

export default function ProfilePage() {
  const { user } = useAuth()

  if (!user) {
    return <div className="p-8">Loading...</div>
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-center gap-6">
        <div className="w-24 h-24 rounded-full bg-primary flex items-center justify-center text-surface font-bold text-3xl md:mr-6">
          {user.name.charAt(0).toUpperCase()}
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">{user.name}</h1>
          <p className="text-gray-600 dark:text-gray-400">{user.email}</p>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-white/10 shadow-sm">
        <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4">Account Information</h2>
        <div className="space-y-4">
          <div className="flex justify-between items-center border-b border-gray-100 dark:border-white/10 pb-2">
            <span className="text-gray-600 dark:text-gray-400">Email</span>
            <span className="text-gray-900 dark:text-gray-100 font-medium">{user.email}</span>
          </div>
          <div className="flex justify-between items-center border-b border-gray-100 dark:border-white/10 pb-2">
            <span className="text-gray-600 dark:text-gray-400">Member Since</span>
            <span className="text-gray-900 dark:text-gray-100 font-medium">Today</span>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-white/10 shadow-sm">
        <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4">Preferences</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-gray-600 dark:text-gray-400">Email Notifications</span>
            <button className="w-12 h-6 bg-secondary dark:bg-gray-700 rounded-full relative">
              <span className="absolute top-1 left-1 w-4 h-4 bg-white dark:bg-gray-300 rounded-full"></span>
            </button>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600 dark:text-gray-400">Push Notifications</span>
            <button className="w-12 h-6 bg-secondary dark:bg-gray-700 rounded-full relative">
              <span className="absolute top-1 left-1 w-4 h-4 bg-white dark:bg-gray-300 rounded-full"></span>
            </button>
          </div>
        </div>
      </div>

      <Link href="/profile/edit" className="px-6 py-3 bg-primary text-surface font-semibold rounded-lg hover:bg-primary-dark transition-colors inline-flex items-center gap-2">
        <span>✏️</span> Edit Profile
      </Link>
    </div>
  )
}