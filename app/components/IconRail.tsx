"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LogoIcon, DashboardIcon, ProfileIcon } from "@/components/icons"
import { ThemeToggle } from "@/components/ThemeToggle"

const railLinks = [
  { href: "/dashboard", label: "Dashboard", Icon: DashboardIcon },
  { href: "/profile", label: "Profile", Icon: ProfileIcon },
]

export function IconRail() {
  const pathname = usePathname()

  return (
    <aside className="w-16 shrink-0 bg-primary flex flex-col items-center py-6 gap-6">
      <div className="w-9 h-9 rounded-full bg-accent flex items-center justify-center text-primary">
        <LogoIcon className="w-5 h-5" />
      </div>

      <nav className="flex-1 flex flex-col items-center gap-3 mt-4">
        {railLinks.map(({ href, label, Icon }) => {
          const active = pathname?.startsWith(href)
          return (
            <Link
              key={href}
              href={href}
              aria-label={label}
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                active
                  ? "bg-accent text-primary"
                  : "text-secondary hover:bg-primary-dark"
              }`}
            >
              <Icon className="w-5 h-5" />
            </Link>
          )
        })}
      </nav>

      <ThemeToggle />
    </aside>
  )
}
