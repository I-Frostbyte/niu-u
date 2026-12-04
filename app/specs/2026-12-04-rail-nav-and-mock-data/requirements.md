# Rail Navigation & Mock Data — Requirements

## Scope

This feature covers four changes to the Phase 6/7 dashboard shell:

1. Move the **Notifications** and **Discovery** entries out of the inner tab panel (`components/TabPanel.tsx`, `lib/dashboard-tabs.tsx`) and into the outer icon rail (`components/IconRail.tsx`), each represented by its own icon.
2. Make the outer icon rail collapsible.
3. Confirm the light/dark toggle (`components/ThemeToggle.tsx`) stays visible and working through the rail changes.
4. Fill the dashboard with dummy data, served through mock functions that mirror the shape of the real gateway calls they'll be replaced by later, with thumbnails drawn from `app/inspo/`.

This is Phase 8 of `app/specs/roadmap.md`.

## Context

- Phase 6 built the current shell: a narrow `primary`-colored icon rail (`IconRail.tsx`, logo + Dashboard + Profile links + `ThemeToggle`) and a secondary tab panel (`TabPanel.tsx`) listing all 5 sections — Goals, Progress, Achievements, Notifications, Discovery — defined in `lib/dashboard-tabs.tsx`'s `TABS` array and `TabKey` union.
- Phase 7 made the tab panel collapse into an off-canvas drawer below `lg`, and made the light/dark toggle actually re-theme the app via `dark:` variants and an inline anti-flash script in `app/layout.tsx`. The icon rail itself has never been collapsible — it's a fixed `w-16` strip at every width.
- `components/BreadcrumbHeader.tsx` already has its own bell icon that calls `setActiveTab("notifications")` and routes to `/dashboard` if needed — a second existing entry point into Notifications.
- `app/dashboard/page.tsx` and `components/cards.tsx` render every card with `rows`/`bars`/`points`/`items` left `undefined`, so every card always shows its empty state. There is no mock or real data layer feeding them beyond `lib/api.ts`, which only wraps authenticated gateway HTTP calls (unusable without the `gateway`/microservices running).
- `app/inspo/` holds exactly 3 images (`006d2d6da8d2eddb209a0ad12d3fc6c3.webp`, `original-842f9338d7601d5b99a5721eb9a1b492.webp`, `original-concept.webp`) and there is no `public/` directory yet in `app/` (the Next.js project root). `original-concept.webp`'s "Latest Content Insights" list card is the reference format for a thumbnail: a rounded square image to the left of a title/subtitle/meta block.
- `components/icons.tsx` already exports `NotificationIcon` and `DiscoveryIcon` (used today by `TabPanel`), so no new icon needs designing for the rail move.

## Decisions (resolved via user confirmation)

1. **Rail icon behavior — direct shortcuts, bell stays too.** Each of the new Notifications and Discovery rail icons calls `setActiveTab(...)` and navigates to `/dashboard` if not already there, exactly like `BreadcrumbHeader`'s existing bell handler. The breadcrumb header's bell icon is **not** removed — it remains a second, duplicate entry point into Notifications. (The rail gets a new Discovery icon; Notifications is reachable from both the rail and the bell.)
2. **Collapse behavior — expand to labels.** The rail's default/collapsed state is today's icon-only `w-16` strip. A toggle control on the rail expands it to a wider strip (icons + text labels, each a horizontal row, similar in spirit to `TabPanel`'s rows) and back. The expanded/collapsed state persists in `localStorage` (same pattern as `ThemeToggle`'s `niu-u-theme` key) so it survives reloads.
3. **Mock data shape — async functions per domain.** New modules under `lib/mock/` (one per domain: goals, progress, achievements, notifications, discovery) export `async` functions shaped like the gateway calls they'll eventually be replaced by (e.g., `getGoals(): Promise<Goal[]>`), each resolving a small, realistic, hard-coded dataset (via a `Promise.resolve(...)` or a trivial `setTimeout` to mimic latency — implementor's call, see plan). Call sites (`app/dashboard/page.tsx`, profile pages) call these instead of leaving card props `undefined`. Thumbnails cycle round-robin through the 3 `app/inspo/` images for any item that needs one (discovery items, achievement/content list items), copied into `app/public/inspo/` so Next.js can serve them as static assets — `app/inspo/` itself is left as-is (it's the roadmap's own design-reference folder, not a runtime asset folder).

## Goals

- Notifications and Discovery are reachable from the outer rail via their own icons, in addition to Notifications' existing bell shortcut.
- The inner tab panel (`TabPanel.tsx`) lists only Goals, Progress, Achievements; `TabKey` and `TABS` either drop Notifications/Discovery or the inner panel filters them out — implementor's call, see plan group 1.
- The outer rail can be toggled between icon-only and icon+label, with the choice remembered across reloads.
- The light/dark toggle is visibly present in both rail states and still flips the theme correctly.
- Every card on every tab (Goals, Progress, Achievements, Notifications, Discovery) and the profile pages show non-empty, plausible dummy content by default, sourced from `lib/mock/*` functions, not hard-coded inline in components.
- Thumbnail-bearing cards use the mockup's thumbnail-left list-row format, with images cycling through the 3 `app/inspo/` sources.

## Non-Goals

- Wiring any of this to the real `gateway`/microservices. `lib/mock/*` functions are a drop-in replacement target for later `lib/api.ts` calls, not a backend implementation.
- Changing what the inner tab panel's drawer behavior does below `lg` (Phase 7's off-canvas drawer logic is untouched, just with 2 fewer tabs).
- Adding new images beyond the existing 3 in `app/inspo/` — no new artwork is sourced for this phase.
- Changing the color palette, card shapes, or breadcrumb header structure beyond what's needed to add the rail icons and the collapse toggle.

## Anti-Goals

- A rail collapse toggle that only works in one direction, or that resets on every navigation instead of persisting like the theme does.
- Mock data hard-coded directly inside `cards.tsx` or page components instead of behind `lib/mock/*` functions — defeats the point of mirroring the future API shape.
- Removing `BreadcrumbHeader`'s bell icon (explicitly kept per decision 1) or silently making it inert.
- Leaving any card still rendering its empty state once this phase ships, outside of states that are legitimately supposed to look empty (none are — every domain gets dummy data).

## Constraints

- Stack stays Next.js 15 (App Router) + React 19 + TypeScript + Tailwind, per `app/specs/tech-stack.md`.
- Colors stay on the 5 existing Tailwind tokens (`primary`/`secondary`/`accent`/`surface`/`neutral`) from `specs/conventions.md` — no new hex values.
- Any new dated spec/feature work lives under `app/specs/`, per the Feature Directory Rule in `app/specs/tech-stack.md`.
- If this phase touches anything the Makefile or README document (new env flags, run commands), update those too, per the Implementation Rule in `app/specs/roadmap.md`.
