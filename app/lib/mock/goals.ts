export interface Goal {
  id: string
  title: string
  status: "active" | "completed"
}

const GOALS: Goal[] = [
  { id: "goal-1", title: "Run a half marathon", status: "active" },
  { id: "goal-2", title: "Read 12 books this year", status: "active" },
  { id: "goal-3", title: "Learn conversational Swahili", status: "active" },
  { id: "goal-4", title: "Save for a new bike", status: "completed" },
  { id: "goal-5", title: "Complete a 30-day meditation streak", status: "completed" },
]

export async function getGoals(): Promise<Goal[]> {
  return GOALS
}

export interface GoalsOverview {
  active: number
  completed: number
  total: number
}

export async function getGoalsOverview(): Promise<GoalsOverview> {
  const active = GOALS.filter((goal) => goal.status === "active").length
  const completed = GOALS.filter((goal) => goal.status === "completed").length
  return { active, completed, total: GOALS.length }
}
