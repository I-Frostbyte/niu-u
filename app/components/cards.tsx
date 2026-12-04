import { ReactNode } from "react"
import { EyeIcon, AudienceIcon, GrowthIcon, ListIcon, MetricsIcon } from "@/components/icons"

function CardFrame({
  icon,
  title,
  className = "",
  children,
}: {
  icon: ReactNode
  title: string
  className?: string
  children: ReactNode
}) {
  return (
    <div className={`bg-surface dark:bg-gray-800 rounded-xl border border-black/5 dark:border-white/10 shadow-sm p-5 flex flex-col ${className}`}>
      <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 mb-4">
        {icon}
        <h3 className="text-sm font-semibold">{title}</h3>
      </div>
      {children}
    </div>
  )
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex-1 flex items-center justify-center text-center text-sm text-gray-400 dark:text-gray-500 py-6">
      {message}
    </div>
  )
}

export interface StatRow {
  label: string
  value: string
}

export function OverviewCard({
  title = "Overview",
  rows,
  emptyMessage,
  className,
}: {
  title?: string
  rows?: StatRow[]
  emptyMessage: string
  className?: string
}) {
  return (
    <CardFrame icon={<EyeIcon className="w-4 h-4" />} title={title} className={className}>
      {rows && rows.length > 0 ? (
        <div className="space-y-3">
          {rows.map((row) => (
            <div key={row.label} className="flex items-center justify-between border-b border-black/5 dark:border-white/10 pb-2 last:border-0">
              <span className="text-sm text-gray-500 dark:text-gray-400">{row.label}</span>
              <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">{row.value}</span>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState message={emptyMessage} />
      )}
    </CardFrame>
  )
}

export interface BarRow {
  label: string
  value: number
}

export function AudienceCard({
  title = "Audience",
  bars,
  emptyMessage,
  className,
}: {
  title?: string
  bars?: BarRow[]
  emptyMessage: string
  className?: string
}) {
  const max = bars && bars.length > 0 ? Math.max(...bars.map((b) => b.value)) : 0

  return (
    <CardFrame icon={<AudienceIcon className="w-4 h-4" />} title={title} className={className}>
      {bars && bars.length > 0 ? (
        <div className="space-y-3 flex-1">
          {bars.map((bar) => (
            <div key={bar.label} className="flex items-center gap-3 text-xs">
              <span className="w-14 text-gray-500 dark:text-gray-400">{bar.label}</span>
              <div className="flex-1 h-2 bg-secondary/50 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full"
                  style={{ width: `${max ? (bar.value / max) * 100 : 0}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState message={emptyMessage} />
      )}
    </CardFrame>
  )
}

export interface GrowthPoint {
  x: number
  y: number
}

export function GrowthCard({
  title = "Growth",
  points,
  emptyMessage,
  className,
}: {
  title?: string
  points?: GrowthPoint[]
  emptyMessage: string
  className?: string
}) {
  const path =
    points && points.length > 1
      ? points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ")
      : ""

  return (
    <CardFrame icon={<GrowthIcon className="w-4 h-4" />} title={title} className={className}>
      {path ? (
        <svg viewBox="0 0 100 40" className="w-full h-24 flex-1" preserveAspectRatio="none">
          <path d={path} fill="none" stroke="#1B4D3E" strokeWidth="2" />
        </svg>
      ) : (
        <EmptyState message={emptyMessage} />
      )}
    </CardFrame>
  )
}

export interface ListItem {
  title: string
  subtitle: string
  thumbnail?: string
}

export function ListCard({
  title = "Latest Content Insights",
  items,
  emptyMessage,
  className,
}: {
  title?: string
  items?: ListItem[]
  emptyMessage: string
  className?: string
}) {
  return (
    <CardFrame icon={<ListIcon className="w-4 h-4" />} title={title} className={className}>
      {items && items.length > 0 ? (
        <ul className="space-y-3 flex-1">
          {items.map((item) => (
            <li key={item.title} className="flex items-center gap-3 border-b border-black/5 dark:border-white/10 pb-3 last:border-0">
              {item.thumbnail && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.thumbnail}
                  alt=""
                  className="w-10 h-10 rounded-lg object-cover shrink-0"
                />
              )}
              <div className="flex flex-col min-w-0">
                <span className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">{item.title}</span>
                <span className="text-xs text-gray-500 dark:text-gray-400 truncate">{item.subtitle}</span>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState message={emptyMessage} />
      )}
    </CardFrame>
  )
}

export function MetricsCard({
  title = "Messaging Performance",
  rows,
  emptyMessage,
  className,
}: {
  title?: string
  rows?: StatRow[]
  emptyMessage: string
  className?: string
}) {
  return (
    <CardFrame icon={<MetricsIcon className="w-4 h-4" />} title={title} className={className}>
      {rows && rows.length > 0 ? (
        <div className="space-y-3">
          {rows.map((row) => (
            <div key={row.label} className="flex items-center justify-between">
              <span className="text-sm text-gray-500 dark:text-gray-400">{row.label}</span>
              <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">{row.value}</span>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState message={emptyMessage} />
      )}
    </CardFrame>
  )
}
