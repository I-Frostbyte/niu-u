# Rail Navigation & Mock Data — Validation

How to confirm this phase is done and safe to merge. Run from `app/`.

## 1. Build and type safety

- `npm run build` completes with no TypeScript or build errors.
- `npm run dev` starts cleanly with no console errors on first load of `/dashboard` and `/profile`.

## 2. Inner tab panel

- `components/TabPanel.tsx` lists exactly 3 rows: Goals, Progress, Achievements. Notifications and Discovery no longer appear there.
- Clicking each of the 3 remaining rows still swaps `activeTab` and the breadcrumb label, same as before this phase.

## 3. Outer rail — new icons

- The outer icon rail shows icons for Dashboard, Profile, Notifications, and Discovery (plus the logo and theme toggle).
- Clicking the rail's Notifications icon navigates to `/dashboard` (if elsewhere) and sets the active tab/breadcrumb label to Notifications; same for Discovery.
- The rail's Notifications/Discovery icons show an active/highlighted state when their tab is selected and the user is on `/dashboard`, matching the existing Dashboard/Profile link highlight style.
- `components/BreadcrumbHeader.tsx`'s bell icon is still present and still routes to Notifications (decision 1: duplicate entry point, not removed).

## 4. Outer rail — collapsible

- A toggle control on the rail switches it between icon-only and icon+label (expanded) states.
- Reloading the page after toggling keeps the chosen state (persisted via `localStorage`, same mechanism as the theme toggle).
- In the expanded state, every rail entry (logo, Dashboard, Profile, Notifications, Discovery, theme toggle) shows a text label next to its icon; in the collapsed state, the rail looks the same as it did before this phase.
- The inner tab panel's drawer positioning (the `left-16`-style offset) stays visually correct in both rail states — no overlap or gap between the rail and the tab panel/drawer at any width.

## 5. Theme toggle still works

- The light/dark toggle is visible in both collapsed and expanded rail states.
- Clicking it flips the whole app's theme (not just the page background) and the choice persists across a reload, with no flash of the wrong theme — confirms no regression of Phase 7's work.

## 6. Dummy data

- Every card under every one of the 5 tabs (Goals, Progress, Achievements, Notifications, Discovery) shows non-empty, plausible content by default — none fall back to their empty-state message.
- Goals: Overview card shows nonzero active/completed/total counts; a goals list/detail view (if added) shows named goals.
- Progress: the Growth-card chart renders a visible line from more than one data point.
- Achievements: the list card shows named achievements, each with a thumbnail image.
- Notifications: the Metrics card shows nonzero total/unread/read counts.
- Discovery: the Audience-style bar card and/or a content feed show named trending items, with thumbnails on any feed/list items.
- Every thumbnail image actually loads (no broken image icon) — confirms the `app/inspo/` → `app/public/inspo/` copy and the `/inspo/<filename>` paths are correct.
- `app/profile/page.tsx` shows the mock user's real fields (name, etc.) with nothing left as a raw placeholder.
- `grep -rn "lib/mock" app components` shows every mock domain function is called from at least one page/component — none are dead code.
- Reading `lib/mock/*`: every exported data-fetching function is `async`/returns a `Promise`, and no mock data is instead hard-coded directly inside `components/cards.tsx` or a page component.

## 7. Docs stay in sync

- If any run command or env flag changed, `README.md` and `Makefile` reflect it (Implementation Rule in `app/specs/roadmap.md`). Expected: no change needed.
- `app/specs/roadmap.md` Phase 8 accurately describes what shipped.

## Merge bar

All of sections 1–6 must pass before this phase is considered done. Section 7 is required whenever its trigger condition (a changed command/flag) applies; otherwise it's a no-op check.
