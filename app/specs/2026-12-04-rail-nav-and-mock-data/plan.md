# Rail Navigation & Mock Data — Plan

See `requirements.md` for scope and decisions. Tasks are numbered groups; later groups assume earlier ones are done.

## 1. Tab model: drop Notifications/Discovery from the inner panel

1.1. In `lib/dashboard-tabs.tsx`, split the single `TABS`/`TabKey` list: keep `TabKey` as the full union (`"goals" | "progress" | "achievements" | "notifications" | "discovery"`) since the breadcrumb/rail still need to set these as the active tab, but add a narrower `PANEL_TABS` (or filter `TABS` at the call site) containing only Goals, Progress, Achievements for `TabPanel.tsx` to render.

1.2. Update `components/TabPanel.tsx` to map over the narrowed tab list instead of `TABS`.

1.3. No change to `DashboardTabsProvider`'s `activeTab`/`setActiveTab` state shape — Notifications/Discovery remain valid `activeTab` values, just no longer have a row in the inner panel.

## 2. Outer rail: add Notifications/Discovery icons

2.1. In `components/IconRail.tsx`, add two new rail entries alongside the existing Dashboard/Profile links, using the already-exported `NotificationIcon` and `DiscoveryIcon` from `components/icons.tsx`.

2.2. Unlike the existing `railLinks` (which are plain `Link`s), the new entries need `useDashboardTabs()`'s `setActiveTab` plus a router push to `/dashboard` when not already there — mirror `BreadcrumbHeader.tsx`'s `goToNotifications` pattern exactly (copy the shape, don't invent a new one). Active-state highlighting for these two checks `pathname.startsWith("/dashboard") && activeTab === "notifications" | "discovery"` instead of `pathname.startsWith(href)`.

2.3. Leave `BreadcrumbHeader.tsx`'s existing bell icon/handler untouched (decision 1: it stays as a duplicate entry point).

## 3. Outer rail: collapsible

3.1. Add collapsed/expanded state to `IconRail.tsx` (a `useState` + `useEffect` reading/writing a `niu-u-rail-collapsed` `localStorage` key, same pattern as `ThemeToggle`'s `niu-u-theme`). Default to collapsed (today's look) when nothing is stored.

3.2. Add a toggle control (chevron icon button) at the top or bottom of the rail, above the `ThemeToggle`, that flips the stored state.

3.3. When expanded, widen the rail (e.g., from `w-16` to `w-48`) and render each link/icon as a horizontal row with a text label next to the icon, instead of a centered icon-only button — for the logo mark, the Dashboard/Profile links, and the new Notifications/Discovery entries alike.

3.4. `ThemeToggle` stays pinned at the bottom of the rail in both states — in the expanded state give it a label too ("Light mode"/"Dark mode") so it reads consistently with the other rows; in the collapsed state it's unchanged from today.

3.5. `components/DashboardShell.tsx` and `components/TabPanel.tsx`'s fixed `left-16` offset (used for the drawer's mobile positioning) need to track the rail's current width instead of a hard-coded `16`— either read the same collapsed/expanded state (lifted into a shared context or passed down) or switch the drawer's left offset to a CSS variable the rail sets. Pick whichever is simpler to keep in sync; don't let the two tracks drift.

## 4. Mock data layer

4.1. Create `lib/mock/` with one module per domain:
   - `lib/mock/goals.ts` — `getGoals()`, `getGoalsOverview()` (active/completed/total counts for the Overview card)
   - `lib/mock/progress.ts` — `getProgressSeries()` (a handful of `{ x, y }` points for the Growth card)
   - `lib/mock/achievements.ts` — `getAchievements()` (list items, each with a title/subtitle and a thumbnail)
   - `lib/mock/notifications.ts` — `getNotifications()`, `getNotificationStats()` (total/unread/read counts for the Metrics card)
   - `lib/mock/discovery.ts` — `getDiscoveryTrends()` (bar-chart rows for the Audience-card position), `getDiscoveryFeed()` (list items with thumbnails, for a content-list style view)

   Each function is `async` and returns a `Promise` of a typed shape (define the item types alongside the functions, e.g. `Goal`, `Achievement`, `DiscoveryItem`), so swapping in a real `lib/api.ts` call later is a same-signature replacement at each call site.

4.2. Add a small `lib/mock/thumbnails.ts` helper that cycles round-robin through 3 fixed public paths (`/inspo/<file>.webp`) and returns the next one each call, so every mock list builder can attach a thumbnail without duplicating the cycling logic.

4.3. Copy (don't move) the 3 files from `app/inspo/` into a new `app/public/inspo/` directory so Next.js can serve them as static assets at `/inspo/<filename>`. `app/inspo/` keeps its originals as the roadmap's design-reference copies.

4.4. Wire `app/dashboard/page.tsx` to call the matching `lib/mock/*` function per `activeTab` (replacing today's all-`undefined` props) so every card renders real-looking rows/bars/points/items instead of its empty state.

4.5. For the Achievements and Discovery list-style cards, extend `components/cards.tsx`'s `ListItem`/`ListCard` (or add a thumbnail-aware variant) to render the thumbnail image to the left of the title/subtitle, matching `original-concept.webp`'s list-row format (rounded thumbnail, title, subtitle/meta below it).

4.6. Fill `app/profile/page.tsx` with the mock user's existing data where present (no new mock needed — `lib/auth.tsx`'s `MOCK_USER` already supplies this) and confirm nothing on that page still shows a placeholder that mock data could reasonably cover.

## 5. Verify theme toggle through the rail changes

5.1. After groups 2–3 land, manually confirm the light/dark toggle is visible and clickable in both collapsed and expanded rail states, and that it still flips `document.documentElement`'s `dark` class and persists via `niu-u-theme` — no regression from Phase 7's working implementation.

## 6. Docs

6.1. Update `README.md`/`Makefile` only if this phase introduces a new run command or env flag (it shouldn't — no new env flags are planned here); otherwise this group is a no-op.

6.2. Confirm `app/specs/roadmap.md` Phase 8 entry (added alongside this plan) matches what actually shipped; amend if scope shifted during implementation.
