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
        <div className="w-24 h-24 rounded-full bg-primary flex items-center justify-center text-gray-900 font-bold text-3xl md:mr-6">
          {user.name.charAt(0).toUpperCase()}
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{user.name}</h1>
          <p className="text-gray-600">{user.email}</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Account Information</h2>
        <div className="space-y-4">
          <div className="flex justify-between items-center border-b border-gray-100 pb-2">
            <span className="text-gray-600">Email</span>
            <span className="text-gray-900 font-medium">{user.email}</span>
          </div>
          <div className="flex justify-between items-center border-b border-gray-100 pb-2">
            <span className="text-gray-600">Member Since</span>
            <span className="text-gray-900 font-medium">Today</span>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Preferences</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Email Notifications</span>
            <button className="w-12 h-6 bg-secondary rounded-full relative">
              <span className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full"></span>
            </button>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Push Notifications</span>
            <button className="w-12 h-6 bg-secondary rounded-full relative">
              <span className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full"></span>
            </button>
          </div>
        </div>
      </div>

      <Link href="/profile/edit" className="px-6 py-3 bg-primary text-gray-900 font-semibold rounded-lg hover:bg-primary-dark transition-colors inline-flex items-center gap-2">
        <span>✏️</span> Edit Profile
      </Link>
    </div>
  )
}