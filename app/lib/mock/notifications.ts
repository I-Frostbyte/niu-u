export interface Notification {
  id: string
  title: string
  body: string
  read: boolean
}

const NOTIFICATIONS: Notification[] = [
  { id: "n-1", title: "Goal reminder", body: "You're 2 days from your weekly goal deadline.", read: false },
  { id: "n-2", title: "New achievement", body: 'You unlocked "Consistency Streak".', read: false },
  { id: "n-3", title: "Discovery pick", body: "A new trending topic matches your interests.", read: true },
  { id: "n-4", title: "Progress logged", body: "Your progress entry was saved.", read: true },
]

export async function getNotifications(): Promise<Notification[]> {
  return NOTIFICATIONS
}

export interface NotificationStats {
  total: number
  unread: number
  read: number
}

export async function getNotificationStats(): Promise<NotificationStats> {
  const unread = NOTIFICATIONS.filter((notification) => !notification.read).length
  const read = NOTIFICATIONS.filter((notification) => notification.read).length
  return { total: NOTIFICATIONS.length, unread, read }
}
