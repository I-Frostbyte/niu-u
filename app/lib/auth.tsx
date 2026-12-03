"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from "react"

export interface User {
  id: string
  email: string
  name: string
  avatarUrl?: string
}

export interface AuthContextType {
  user: User | null
  token: string | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (email: string, password: string, name: string) => Promise<void>
  logout: () => void
  updateProfile: (updates: Partial<User>) => Promise<void>
}

const MOCK_USER: User = {
  id: "dev-user-1",
  email: "demo@niu-u.local",
  name: "Demo User",
  avatarUrl: undefined,
}

const MOCK_TOKEN = "dev-mock-token-123"

const isMockAuth = () => process.env.NEXT_PUBLIC_MOCK_AUTH === "true"

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (isMockAuth()) {
      setToken(MOCK_TOKEN)
      setUser(MOCK_USER)
      localStorage.setItem("niu-u-token", MOCK_TOKEN)
      localStorage.setItem("niu-u-user", JSON.stringify(MOCK_USER))
      setIsLoading(false)
      return
    }

    const savedToken = localStorage.getItem("niu-u-token")
    const savedUser = localStorage.getItem("niu-u-user")
    if (savedToken && savedUser) {
      setToken(savedToken)
      setUser(JSON.parse(savedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    if (isMockAuth()) {
      setToken(MOCK_TOKEN)
      setUser(MOCK_USER)
      localStorage.setItem("niu-u-token", MOCK_TOKEN)
      localStorage.setItem("niu-u-user", JSON.stringify(MOCK_USER))
      return
    }
    const res = await fetch("http://localhost:8080/v1/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    })
    if (!res.ok) throw new Error("Login failed")
    const data = await res.json()
    setToken(data.token)
    setUser(data.user)
    localStorage.setItem("niu-u-token", data.token)
    localStorage.setItem("niu-u-user", JSON.stringify(data.user))
  }

  const register = async (email: string, password: string, name: string) => {
    if (isMockAuth()) {
      setToken(MOCK_TOKEN)
      setUser(MOCK_USER)
      localStorage.setItem("niu-u-token", MOCK_TOKEN)
      localStorage.setItem("niu-u-user", JSON.stringify(MOCK_USER))
      return
    }
    const res = await fetch("http://localhost:8080/v1/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, name }),
    })
    if (!res.ok) throw new Error("Registration failed")
    const data = await res.json()
    setToken(data.token)
    setUser(data.user)
    localStorage.setItem("niu-u-token", data.token)
    localStorage.setItem("niu-u-user", JSON.stringify(data.user))
  }

  const logout = () => {
    setUser(null)
    setToken(null)
    localStorage.removeItem("niu-u-token")
    localStorage.removeItem("niu-u-user")
    window.location.href = "/login"
  }

  const updateProfile = async (updates: Partial<User>) => {
    if (isMockAuth()) {
      const updated = { ...MOCK_USER, ...updates }
      setUser(updated)
      localStorage.setItem("niu-u-user", JSON.stringify(updated))
      return
    }
    if (!token) throw new Error("Not authenticated")
    const res = await fetch("http://localhost:8080/v1/users/profile", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(updates),
    })
    if (!res.ok) throw new Error("Profile update failed")
    const updated = await res.json()
    setUser(updated)
    localStorage.setItem("niu-u-user", JSON.stringify(updated))
  }

  return (
    <AuthContext.Provider value={{ user, token, isLoading, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used within AuthProvider")
  return ctx
}