# Oleo Dashboard Redesign — Requirements

## Scope

This feature replaces the web app's entire current UI (navbar, sidebar, dashboard page, profile pages, login/register pages) with a full implementation of the layout found in `app/inspo/original-concept.webp`, retargeted to Niu-U's own mission content. It also suppresses the auth stage so the app runs fully without a backend, and expands the shared color palette to match the mockup.

This is Phase 6 of `app/specs/roadmap.md`.

## Context

- The web app (`app/specs/mission.md`) is the desktop-first dashboard hub of the Niu-U personal digital-life ecosystem: goals, progress, notifications, and discovery across the `endeavors`, `notifications`, `zeitgeist`, and `users` microservices, all behind the `gateway`.
- Phase 1 already built a placeholder dashboard shell (`components/DashboardShell.tsx`, `Navbar.tsx`, `Sidebar.tsx`), auth pages (`app/login`, `app/register`), and a profile view/edit flow, styled with a 3-token color palette (primary `#DAB1DA`, secondary `#FDFBD4`, neutral `#ADEBB3`).
- A mock-auth path already exists (`lib/auth.tsx`, gated by `NEXT_PUBLIC_MOCK_AUTH=true` in `.env.local`): it fabricates a `MOCK_USER` and `MOCK_TOKEN` so the app runs without the `gateway`/`users` backend.
- `app/inspo/original-concept.webp` depicts a social-media analytics dashboard ("Oleo"): a dark icon rail on the far left, a secondary panel with a search box and 5 switchable tabs (originally Facebook/Instagram/Threads/Twitter/LinkedIn), a breadcrumb header with notification/profile icons, an "Overview" stat card, an "Audience" bar-chart card, a "Growth" line-chart card, a scrollable "Latest Content Insights" list card, and a "Messaging Performance" metrics card, plus a light/dark toggle and an upgrade-plan promo box.

## Decisions (resolved via user confirmation)

1. **Auth suppression — full bypass, routes orphaned.** No navigation link, redirect guard, or UI control ever points at `/login` or `/register`. The app always enters directly into the dashboard shell on the existing mock user. The `/login` and `/register` page files and the gateway-backed code paths in `lib/auth.tsx` are left in place, untouched and unlinked, so they can be re-wired once the `users`/`gateway` auth endpoints exist. This is a *suppression*, not a deletion.
2. **Tab mapping — mission-aligned.** The mockup's 5 secondary tabs become: **Goals**, **Progress**, **Achievements**, **Notifications**, **Discovery** — mapping directly to the `endeavors` service (goals/progress/achievements), the `notifications` service, and the `zeitgeist` service (discovery). Each tab swaps the main content area's cards to that section's own data, in the same card layout the mockup uses per network.
3. **Color palette — expanded to 5 tokens.** `specs/conventions.md`'s Design System section now defines `primary`, `secondary`, `accent`, `surface`, and `neutral` (previously just `primary`/`secondary`/`neutral`), with hex values sampled from `original-concept.webp`. This has already been applied to `specs/conventions.md` as part of scoping this phase; implementation must carry these into `tailwind.config.js`, `globals.css`, and every component.

## Goals

- One-to-one visual implementation of `original-concept.webp`'s structure and spacing: icon rail, secondary tab panel, breadcrumb header, and the 5 main content cards.
- All mockup chrome (search box, notification/profile icons, light/dark toggle, upgrade promo) is present and functional where it has a real analog in Niu-U (e.g., the toggle actually switches theme; notification icon links to the Notifications tab).
- Every card's content is real Niu-U domain content (goals, progress entries, achievements, notifications, discovery items) backed by `lib/api.ts` calls through the gateway where live data exists, or clearly-labeled empty/zero states where it doesn't yet (no microservice is being built in this phase).
- The app is usable end-to-end (`npm run dev`, `next build`) with zero references to the old 3-token palette or the Phase 1 shell components.

## Non-Goals

- Building or wiring new backend functionality in `endeavors`, `notifications`, `zeitgeist`, `users`, or `gateway`. Cards use whatever `lib/api.ts` already exposes; anything missing gets an empty state, not a stub backend.
- Re-enabling real authentication. Login/register remain suppressed; restoring them is a future phase.
- Mobile app changes. `mobile/` is untouched; it inherits the new conventions.md palette only when it's next worked on.
- Pixel-perfect cloning of the mockup's literal icon set or stock imagery — icons are chosen to fit Niu-U's content, not copied verbatim from the social-media original.

## Anti-Goals

- Leaving any dead code path that silently reintroduces the login/register gate (e.g., a stray `redirect to /login` left in a shared layout).
- Any component still importing or rendering with the old `primary`/`secondary`/`neutral` hex values after this phase ships.
- A redesign that only changes colors/tabs but keeps the old Phase 1 layout structure — the requirement is a full replacement of the shell, not a reskin.

## Constraints

- Stack stays Next.js 15 (App Router) + React 19 + TypeScript + Tailwind, per `app/specs/tech-stack.md`.
- Colors must be read from Tailwind theme tokens (`tailwind.config.js`) that mirror `specs/conventions.md`, never hard-coded hex values in components, per the existing project convention.
- Any new dated spec/feature work must live under `app/specs/`, per the Feature Directory Rule in `app/specs/tech-stack.md`.
- If this phase touches anything the Makefile or README document (run commands, env flags), update those too, per the Implementation Rule in `app/specs/roadmap.md`.
