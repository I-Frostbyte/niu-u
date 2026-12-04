import { nextThumbnail } from "./thumbnails"

export interface DiscoveryTrend {
  label: string
  value: number
}

const TRENDS: DiscoveryTrend[] = [
  { label: "Fitness", value: 82 },
  { label: "Reading", value: 61 },
  { label: "Mindset", value: 47 },
  { label: "Finance", value: 35 },
]

export async function getDiscoveryTrends(): Promise<DiscoveryTrend[]> {
  return TRENDS
}

export interface DiscoveryItem {
  title: string
  subtitle: string
  thumbnail: string
}

const FEED_SEEDS: { title: string; subtitle: string }[] = [
  { title: "5 habits of consistent goal-setters", subtitle: "Zeitgeist · Personal Growth" },
  { title: "The science of small wins", subtitle: "Zeitgeist · Motivation" },
  { title: "How community accelerates progress", subtitle: "Zeitgeist · Community" },
]

export async function getDiscoveryFeed(): Promise<DiscoveryItem[]> {
  return FEED_SEEDS.map((seed) => ({ ...seed, thumbnail: nextThumbnail() }))
}
