export interface ProgressPoint {
  x: number
  y: number
}

const PROGRESS_SERIES: ProgressPoint[] = [
  { x: 0, y: 32 },
  { x: 15, y: 28 },
  { x: 30, y: 24 },
  { x: 45, y: 20 },
  { x: 60, y: 22 },
  { x: 75, y: 14 },
  { x: 90, y: 10 },
  { x: 100, y: 6 },
]

export async function getProgressSeries(): Promise<ProgressPoint[]> {
  return PROGRESS_SERIES
}
