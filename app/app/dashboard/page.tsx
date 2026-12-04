"use client"

import { useAuth } from "@/lib/auth"
import { useDashboardTabs } from "@/lib/dashboard-tabs"
import {
  OverviewCard,
  AudienceCard,
  GrowthCard,
  ListCard,
  MetricsCard,
} from "@/components/cards"

export default function DashboardPage() {
  const { user } = useAuth()
  const { activeTab } = useDashboardTabs()

  return (
    <div className="space-y-6">
      <p className="text-sm text-gray-500 dark:text-gray-400">
        Welcome back, {user?.name || "User"} — here's your {activeTab} overview.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <OverviewCard
          className="lg:col-span-5"
          title={activeTab === "goals" ? "Goals Overview" : "Overview"}
          rows={
            activeTab === "goals"
              ? [
                  { label: "Active Goals", value: "0" },
                  { label: "Completed Goals", value: "0" },
                  { label: "Total Goals", value: "0" },
                ]
              : undefined
          }
          emptyMessage={
            activeTab === "goals" ? "No goals yet — create your first goal." : "No overview data yet."
          }
        />
        <AudienceCard
          className="lg:col-span-3"
          title={activeTab === "discovery" ? "Trending Topics" : "Audience"}
          emptyMessage={
            activeTab === "discovery"
              ? "No discovery content yet — connect a source to explore trends."
              : "No audience data yet."
          }
        />
        <GrowthCard
          className="lg:col-span-4"
          title={activeTab === "progress" ? "Progress Over Time" : "Growth"}
          points={undefined}
          emptyMessage={
            activeTab === "progress" ? "No progress logged yet." : "No growth data yet."
          }
        />
        <ListCard
          className="lg:col-span-8"
          title={activeTab === "achievements" ? "Achievements" : "Latest Content Insights"}
          items={undefined}
          emptyMessage={
            activeTab === "achievements"
              ? "No achievements yet — complete goals to earn them."
              : "No content insights yet."
          }
        />
        <MetricsCard
          className="lg:col-span-4"
          title={activeTab === "notifications" ? "Notification Activity" : "Messaging Performance"}
          rows={
            activeTab === "notifications"
              ? [
                  { label: "Total", value: "0" },
                  { label: "Unread", value: "0" },
                  { label: "Read", value: "0" },
                ]
              : undefined
          }
          emptyMessage={activeTab === "notifications" ? "All caught up." : "No messaging data yet."}
        />
      </div>
    </div>
  )
}
