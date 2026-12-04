# Oleo Dashboard Redesign — Plan

See `requirements.md` for scope and decisions. Tasks are numbered groups; later groups assume earlier ones are done.

## 1. Color tokens

1.1. Update `tailwind.config.js`: replace the 3-color theme (`primary`/`secondary`/`neutral`, each with only a `DEFAULT`/`dark`) with the 5 tokens from `specs/conventions.md` (`primary` `#1B4D3E`, `secondary` `#BFE8D4`, `accent` `#F4C430`, `surface` `#FDFCF7`, `neutral` `#7FD9C0`). Keep a `dark` shade per token (derive by darkening ~15%) for hover/active states, matching the existing pattern.

1.2. Update `app/globals.css`: remove any hard-coded color values tied to the old palette; if there are CSS custom properties mirroring the Tailwind theme, update them to the new tokens.

1.3. Grep the whole `app/` tree for the literal old hex values (`#DAB1DA`, `#FDFBD4`, `#ADEBB3`) and for `bg-primary`, `text-primary`, `bg-secondary`, `bg-neutral`, etc., to produce the full list of components touched in groups 2–5. No component should still reference the old hexes when this phase is done.

## 2. Suppress the auth stage

2.1. In `lib/auth.tsx`, leave `AuthProvider`, `MOCK_USER`, `MOCK_TOKEN`, and the gateway-backed `login`/`register`/`logout`/`updateProfile` code paths exactly as they are (no deletion) — they're the re-wiring point for a future phase.

2.2. Remove every navigational path to `/login` and `/register`: delete the Sign In / Create Account links and the Sign Out button from wherever the new navbar/rail lives (group 3), and delete the `/login` and `/register` links from the landing page (`app/page.tsx`) if a separate landing page still exists after group 3 (it may not — see 3.1).

2.3. Confirm nothing redirects an authenticated-looking route to `/login` (there is no such guard today in `app/dashboard/layout.tsx`, but re-check after the shell rewrite in group 3 doesn't introduce one).

2.4. Leave the `app/login/page.tsx` and `app/register/page.tsx` files and `components/AuthForm.tsx` in place, untouched and unlinked.

## 3. Rebuild the shell to match `original-concept.webp`

3.1. Decide the app's single entry point: the root route (`app/page.tsx`) renders the dashboard shell directly (on the mock user) instead of a separate marketing landing page, since there's no login step to land on first. Confirm with a quick look at whether `app/page.tsx` and `app/dashboard/page.tsx` should merge into one route, or `app/page.tsx` redirects straight to `/dashboard` — pick whichever keeps `/dashboard` as the one real content route listed in `app/specs/mission.md` and avoids a dead-end marketing page.

3.2. Replace `components/Sidebar.tsx` and `components/Navbar.tsx` with the mockup's two-part left structure:
   - A narrow dark (`primary`) icon rail: logo mark at top, a vertical stack of section icons, a highlighted/active icon state (using `accent`), and the light/dark toggle pinned at the bottom.
   - A wider secondary panel: a search input, then the 5 tabs from `requirements.md` decision 2 (Goals, Progress, Achievements, Notifications, Discovery) as the vertical tab list, each with an icon and label, active tab highlighted.

3.3. Replace `components/DashboardShell.tsx`'s layout math (fixed navbar height, `md:pl-64` sidebar offset) with a layout matching the mockup's proportions: icon rail + secondary panel + main content area as CSS flex/grid columns, main content on a `surface`-colored canvas over a `neutral`-colored page background (matching the mockup's outer teal frame).

3.4. Add the breadcrumb header bar in the main content area (e.g., "Goals / Overview" style breadcrumb, matching the mockup's "Analytics / Facebook"), with notification-bell and profile icons at the right (bell links to the Notifications tab; profile icon links to `/profile`).

## 4. Rebuild tab content to real Niu-U domain content

4.1. Goals tab: port/replace the current dashboard page's "Active Goals" card into the mockup's "Overview" card position; add list/detail-style content using whatever `lib/api.ts` exposes for goals, with an empty state if nothing exists yet.

4.2. Progress tab: use the mockup's "Growth" line-chart card position for a progress-over-time chart; empty/placeholder state if no progress data exists yet.

4.3. Achievements tab: use the mockup's "Latest Content Insights" list-card position for an achievements gallery list; empty state if none exist yet.

4.4. Notifications tab: use the mockup's "Messaging Performance" metrics-card position for notification counts/read-unread stats; empty state ("All caught up") if none exist yet.

4.5. Discovery tab: use the mockup's "Audience" bar-chart card position for trending/discovery content from the `zeitgeist` service; empty state if none exist yet.

4.6. Each tab keeps the mockup's card *shapes* (stat card, bar-chart card, line-chart card, list card, metrics card) even where the underlying data is an empty state — the empty state replaces the data, not the card.

## 5. Profile pages

5.1. Update `app/profile/page.tsx` and `app/profile/edit/page.tsx` to use the new 5-token palette and the new shell (via whatever layout group 3 produces) instead of the old `Sidebar`/`Navbar`. No functional change to profile view/edit itself.

## 6. Cleanup and docs

6.1. Delete the old `components/DashboardShell.tsx`, `Navbar.tsx`, `Sidebar.tsx` only once their replacements from group 3 are confirmed working (don't leave both versions side by side at the end).

6.2. Re-run the group-1.3 grep to confirm zero remaining references to the old hex values or old Tailwind color tokens.

6.3. Update `README.md` and `Makefile` if this phase changes any run command, env flag, or documented route (per the roadmap's Implementation Rule) — e.g., if `NEXT_PUBLIC_MOCK_AUTH` behavior or the app's entry route changes.

6.4. Confirm `app/specs/roadmap.md` Phase 6 checklist (already written) matches what actually shipped; amend if scope shifted during implementation.
