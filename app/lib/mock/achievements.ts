import { nextThumbnail } from "./thumbnails"

export interface Achievement {
  title: string
  subtitle: string
  thumbnail: string
}

const ACHIEVEMENT_SEEDS: { title: string; subtitle: string }[] = [
  { title: "Early Riser", subtitle: "Logged progress before 7am, 10 days running" },
  { title: "Goal Getter", subtitle: "Completed your first goal" },
  { title: "Consistency Streak", subtitle: "30-day meditation streak completed" },
  { title: "Bookworm", subtitle: "Finished 5 books this quarter" },
]

export async function getAchievements(): Promise<Achievement[]> {
  return ACHIEVEMENT_SEEDS.map((seed) => ({ ...seed, thumbnail: nextThumbnail() }))
}
