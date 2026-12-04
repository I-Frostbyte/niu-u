"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@/lib/auth"
import { useDashboardTabs } from "@/lib/dashboard-tabs"
import {
  OverviewCard,
  AudienceCard,
  GrowthCard,
  ListCard,
  MetricsCard,
  StatRow,
  BarRow,
  GrowthPoint,
  ListItem,
} from "@/components/cards"
import { getGoalsOverview } from "@/lib/mock/goals"
import { getProgressSeries } from "@/lib/mock/progress"
import { getAchievements } from "@/lib/mock/achievements"
import { getNotificationStats } from "@/lib/mock/notifications"
import { getDiscoveryTrends, getDiscoveryFeed } from "@/lib/mock/discovery"

export default function DashboardPage() {
  const { user } = useAuth()
  const { activeTab } = useDashboardTabs()

  const [overviewRows, setOverviewRows] = useState<StatRow[]>()
  const [audienceBars, setAudienceBars] = useState<BarRow[]>()
  const [growthPoints, setGrowthPoints] = useState<GrowthPoint[]>()
  const [achievementItems, setAchievementItems] = useState<ListItem[]>()
  const [discoveryItems, setDiscoveryItems] = useState<ListItem[]>()
  const [metricsRows, setMetricsRows] = useState<StatRow[]>()

  useEffect(() => {
    getGoalsOverview().then((overview) =>
      setOverviewRows([
        { label: "Active Goals", value: String(overview.active) },
        { label: "Completed Goals", value: String(overview.completed) },
        { label: "Total Goals", value: String(overview.total) },
      ])
    )
    getDiscoveryTrends().then((trends) =>
      setAudienceBars(trends.map((trend) => ({ label: trend.label, value: trend.value })))
    )
    getProgressSeries().then(setGrowthPoints)
    getAchievements().then((achievements) =>
      setAchievementItems(
        achievements.map((achievement) => ({
          title: achievement.title,
          subtitle: achievement.subtitle,
          thumbnail: achievement.thumbnail,
        }))
      )
    )
    getDiscoveryFeed().then((feed) =>
      setDiscoveryItems(
        feed.map((item) => ({ title: item.title, subtitle: item.subtitle, thumbnail: item.thumbnail }))
      )
    )
    getNotificationStats().then((stats) =>
      setMetricsRows([
        { label: "Total", value: String(stats.total) },
        { label: "Unread", value: String(stats.unread) },
        { label: "Read", value: String(stats.read) },
      ])
    )
  }, [])

  const listItems = activeTab === "achievements" ? achievementItems : discoveryItems

  return (
    <div className="space-y-6">
      <p className="text-sm text-gray-500 dark:text-gray-400">
        Welcome back, {user?.name || "User"} — here's your {activeTab} overview.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <OverviewCard
          className="lg:col-span-5"
          title={activeTab === "goals" ? "Goals Overview" : "Overview"}
          rows={overviewRows}
          emptyMessage="Loading overview…"
        />
        <AudienceCard
          className="lg:col-span-3"
          title={activeTab === "discovery" ? "Trending Topics" : "Audience"}
          bars={audienceBars}
          emptyMessage="Loading trends…"
        />
        <GrowthCard
          className="lg:col-span-4"
          title={activeTab === "progress" ? "Progress Over Time" : "Growth"}
          points={growthPoints}
          emptyMessage="Loading progress…"
        />
        <ListCard
          className="lg:col-span-8"
          title={activeTab === "achievements" ? "Achievements" : "Latest Content Insights"}
          items={listItems}
          emptyMessage="Loading content…"
        />
        <MetricsCard
          className="lg:col-span-4"
          title={activeTab === "notifications" ? "Notification Activity" : "Messaging Performance"}
          rows={metricsRows}
          emptyMessage="Loading messaging data…"
        />
      </div>
    </div>
  )
}
