"use client"

import { useAuth } from "@/lib/auth"
import { useState } from "react"
import Link from "next/link"

export default function ProfileEditPage() {
  const { user, updateProfile } = useAuth()
  const [name, setName] = useState(user?.name || "")
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setMessage("")
    try {
      await updateProfile({ name })
      setMessage("Profile updated successfully!")
    } catch (err: any) {
      setMessage(err.message || "Update failed")
    } finally {
      setSaving(false)
    }
  }

  if (!user) return <div className="p-8">Loading...</div>

  return (
    <div className="max-w-lg mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/profile" className="text-gray-600 hover:text-primary">
          ← Back to Profile
        </Link>
        <h1 className="text-2xl font-bold text-gray-900 flex-1">Edit Profile</h1>
      </div>

      {message && (
        <div className={`p-3 rounded-lg ${
          message === "Profile updated successfully!"
            ? "bg-green-50 text-green-700 border border-green-200"
            : "bg-red-50 text-red-700 border border-red-200"
        }`}>
          {message}
        </div>
      )}

      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={saving}
            className="w-full px-4 py-3 bg-primary text-gray-900 font-semibold rounded-lg hover:bg-primary-dark disabled:opacity-50 transition-colors"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </div>
    </div>
  )
}