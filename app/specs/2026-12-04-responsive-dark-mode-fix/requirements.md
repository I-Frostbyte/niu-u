# Responsive Layout & Dark Mode Fix — Requirements

## Scope

This fix makes the Oleo-inspired dashboard shell (shipped in Phase 6) actually fit any screen size, and makes the existing light/dark toggle actually change the app's appearance. No new features, routes, or backend calls — this is a layout and theming correction over the Phase 6 UI.

This is Phase 7 of `app/specs/roadmap.md`.

## Context

- Phase 6 (`specs/2026-12-04-oleo-dashboard-redesign/`) replaced the shell with a fixed three-column layout: a 64px icon rail (`components/IconRail.tsx`), a 240px tab sidebar (`components/TabPanel.tsx`), and a main content area, wrapped in a `max-w-[1600px]` card (`components/DashboardShell.tsx`). This matches the proportions of `app/inspo/original-concept.webp`, which was designed at desktop width.
- Neither sidebar has any collapse behavior or responsive breakpoint. Below roughly 900–1000px wide, the rail + sidebar + main content's combined minimum width forces horizontal scrolling instead of fitting the viewport.
- The dashboard content grid (`app/dashboard/page.tsx`) already uses responsive `lg:col-span-*` classes and reflows correctly on its own — the overflow problem is the shell (rail + sidebar), not the card grid.
- `components/ThemeToggle.tsx` toggles a `dark` class on `<html>` and persists the choice in `localStorage`. `tailwind.config.js` has `darkMode: "class"` set, so the mechanism is wired up.
- In practice almost nothing visibly changes when toggling: `app/globals.css` only has a `.dark body` rule (page background/text), while `DashboardShell`, `IconRail`, `TabPanel`, `BreadcrumbHeader`, and every card in `components/cards.tsx` hard-code light-mode colors (`bg-surface`, `text-gray-900`, `text-gray-500`, `border-black/5`, `bg-white`) with no `dark:` variants. The `-dark` shades already defined per color token (e.g. `primary-dark`) are used for hover/active states, not for theme switching.
- There's also no inline theme script in `app/layout.tsx`, so on reload the page briefly flashes light mode before `ThemeToggle`'s `useEffect` applies the stored preference.
- `app/specs/mission.md` states the app is responsive "across tablet and desktop breakpoints," but per user decision below, phone widths are now in scope too.

## Decisions (resolved via user confirmation)

1. **Breakpoint target — phones included.** The shell must fit down to a 375px-wide viewport with no horizontal scroll, not just tablet width. This extends `mission.md`'s stated tablet/desktop range down to phones.
2. **Sidebar behavior below the breakpoint — off-canvas drawer.** Below the chosen breakpoint (`lg`, 1024px, matching the dashboard grid's own existing breakpoint so the shell and the content grid change layout at the same point), `TabPanel` becomes a hidden off-canvas drawer, opened by a toggle button added to `BreadcrumbHeader`, with a backdrop that closes it on click/tap. `IconRail` stays visible at all widths as the persistent primary navigation.
3. **Dark mode scope — whole app.** Every component that renders visible chrome gets real `dark:` variants: `DashboardShell`, `IconRail`, `TabPanel`, `BreadcrumbHeader`, all five cards in `components/cards.tsx`, and — for consistency even though they're currently unlinked (Phase 6 auth suppression) — `components/AuthForm.tsx`, `app/profile/page.tsx`, and `app/profile/edit/page.tsx`.

## Goals

- No horizontal scrollbar or clipped content in the dashboard shell at any viewport width from 375px up through desktop.
- Below 1024px wide, `TabPanel` is reachable via a visible toggle control and slides in as a drawer over the content; above 1024px it behaves exactly as it does today (always-visible, in-flow sidebar).
- Toggling the theme button changes background, text, border, and card colors consistently across the dashboard shell, every card, the breadcrumb header, and (for consistency) the profile and auth-form pages — not just the outer page background.
- No flash of the wrong theme on page load/reload when a preference is already stored.
- The existing 5-token color palette (`primary`/`secondary`/`accent`/`surface`/`neutral`) stays the visual identity in both themes — dark mode is a tonal shift (dark surfaces, light text) layered on top of it, not a palette replacement.

## Non-Goals

- Redesigning the visual layout, spacing, or card content beyond what's needed to make it responsive and theme-aware. This is not a Phase 6 do-over.
- Changing the dashboard content grid's own breakpoints (`app/dashboard/page.tsx`) — it already reflows correctly.
- Adding a system-preference (`prefers-color-scheme`) auto-detect mode. The toggle remains the only way to switch; this fix only makes its effect real and persistent.
- Any backend, routing, or auth changes. `/login` and `/register` stay suppressed per Phase 6.
- Touching `mobile/` — this phase is web-app only.

## Anti-Goals

- A "responsive" fix that only hides overflow (e.g. `overflow-x-hidden` on a wrapper) instead of actually reflowing the layout — content must stay fully usable at every supported width, not clipped.
- A dark mode fix that recolors only some components, leaving a visibly mismatched mix of light and dark panels on screen at once.
- Introducing new fixed pixel widths that reproduce the same bug at a different breakpoint.

## Constraints

- Stack stays Next.js 15 (App Router) + React 19 + TypeScript + Tailwind, per `app/specs/tech-stack.md`.
- Colors must stay Tailwind theme tokens (`tailwind.config.js` / `specs/conventions.md`), never raw hex in components; dark-mode colors follow the same rule (Tailwind's standard gray scale or new tokens added to `tailwind.config.js`, not inline hex).
- Any new dated spec/feature work must live under `app/specs/`, per the Feature Directory Rule in `app/specs/tech-stack.md`.
- If this phase changes any run command, env flag, or documented behavior, update `README.md` and the `Makefile`, per the Implementation Rule in `app/specs/roadmap.md`.
