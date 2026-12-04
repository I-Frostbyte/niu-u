# Responsive Layout & Dark Mode Fix — Plan

See `requirements.md` for scope and decisions. Tasks are numbered groups; later groups assume earlier ones are done.

## 1. Drawer state plumbing

1.1. In `lib/dashboard-tabs.tsx`, extend `DashboardTabsContextType`/`DashboardTabsProvider` with `isDrawerOpen` and `setDrawerOpen` (or a `toggleDrawer`) state, defaulting to closed. This is the one shared place both `BreadcrumbHeader` (the toggle button) and `TabPanel` (the drawer itself) need to agree on.

1.2. Close the drawer automatically on tab selection (`selectTab` in `TabPanel`) and on route navigation away from `/dashboard`, so it never stays open covering a page the user just navigated to.

## 2. Responsive shell layout

2.1. In `components/TabPanel.tsx`, keep the `lg:` breakpoint (1024px) as the switch point. Above it: render exactly as today, always in-flow. Below it: render as a fixed-position off-canvas panel (`fixed inset-y-0 left-16 z-40 ...` — offset by the icon rail's 64px width since the rail stays visible), translated off-screen (`-translate-x-full`) when closed and slid in (`translate-x-0`) when `isDrawerOpen`, with a `transition-transform` animation.

2.2. Add a backdrop: a fixed, semi-transparent overlay behind the drawer, visible only below `lg` and only when open, that closes the drawer on click (`onClick={() => setDrawerOpen(false)}`). Render it in `DashboardShell.tsx` or `TabPanel.tsx` — pick whichever keeps the stacking/z-index simplest to reason about.

2.3. In `components/BreadcrumbHeader.tsx`, add a toggle button (hamburger/menu icon) visible only below `lg` (`lg:hidden`), that calls `setDrawerOpen`/`toggleDrawer`. Place it at the header's left edge, before the breadcrumb text.

2.4. In `components/DashboardShell.tsx`, confirm the outer flex row (`IconRail` + `TabPanel` + `main`) no longer assumes `TabPanel`'s 240px always occupies in-flow space below `lg` — since `TabPanel` becomes `fixed` at that width, `main` should naturally take the full remaining width next to just the icon rail. Verify by resizing down to 375px: no element should force the row wider than the viewport.

2.5. Check `IconRail.tsx` and `BreadcrumbHeader.tsx` for any content that doesn't fit at 375px (e.g. header padding, icon spacing) and tighten with responsive padding (`px-4 lg:px-8` etc.) if needed — small tweaks only, not a redesign.

## 3. Dark mode: shared tokens

3.1. In `app/layout.tsx`, add a small inline blocking script in `<head>` (a plain `<script dangerouslySetInnerHTML>`, no new dependency) that reads `localStorage.getItem("niu-u-theme")` and sets `document.documentElement.classList` before first paint, so there's no flash of the wrong theme. Keep `ThemeToggle.tsx`'s own `useEffect` as the source of truth for state after mount — the inline script only prevents the initial flash.

3.2. In `app/globals.css`, replace the single `.dark body` rule with a documented convention comment (one line) establishing the pairing used everywhere below: light surfaces (`bg-surface`, `bg-white`) pair with a dark surface (`dark:bg-gray-900` for the page background, `dark:bg-gray-800` for cards/panels one level up), `text-gray-900`/`text-gray-700` pairs with `dark:text-gray-100`, `text-gray-500`/`text-gray-600`/`text-gray-400` pairs with `dark:text-gray-400`, and `border-black/5`/`border-black/10`/`border-gray-100`/`border-gray-200` pairs with `dark:border-white/10`. Use Tailwind's built-in gray scale — no new tokens needed in `tailwind.config.js`.

## 4. Dark mode: dashboard shell components

4.1. `components/DashboardShell.tsx`: outer wrapper `bg-neutral` → add `dark:bg-gray-950`; the `bg-surface` card → add `dark:bg-gray-900`.

4.2. `components/IconRail.tsx`: it's already dark (`bg-primary`) by design in both themes — confirm it still reads fine against a `dark:bg-gray-950` page background; no change expected beyond maybe `dark:bg-primary-dark` if contrast looks off against the new dark surrounding.

4.3. `components/TabPanel.tsx`: `bg-secondary/40` → add a `dark:bg-gray-800/60` pairing; the search input (`bg-surface border-black/10`) → add `dark:bg-gray-900 dark:border-white/10 dark:text-gray-100`; nav button text colors and active state (`text-gray-600`, `bg-surface text-primary`) → add `dark:text-gray-400` and `dark:bg-gray-900 dark:text-secondary` for active.

4.4. `components/BreadcrumbHeader.tsx`: border, breadcrumb text colors (`text-gray-400`/`text-gray-300`/`text-gray-900`), and the two icon buttons (`bg-surface border-black/10 text-gray-600`) all get `dark:` pairs per the group-3.2 convention.

4.5. `components/cards.tsx`: `CardFrame`'s `bg-surface border-black/5` and header text (`text-gray-500`) get `dark:` pairs once, in the shared `CardFrame`, so all five card types (`OverviewCard`, `AudienceCard`, `GrowthCard`, `ListCard`, `MetricsCard`) inherit it. Then check each card's own inline text/border classes (row labels `text-gray-500`, values `text-gray-900`, dividers `border-black/5`, the `AudienceCard` track `bg-secondary/50`, `EmptyState`'s `text-gray-400`) and add `dark:` pairs per the group-3.2 convention. The `GrowthCard`'s inline SVG stroke (`#1B4D3E`) can stay as-is (it's the `primary` token's hex, readable on both surface tones) unless a dark-mode check in group 5 shows otherwise.

## 5. Dark mode: profile and auth pages

5.1. `app/profile/page.tsx`: the two `bg-white border-gray-200` info cards, and all `text-gray-900`/`text-gray-600`/`border-gray-100` text/divider classes, get `dark:` pairs per the group-3.2 convention. The avatar circle (`bg-primary text-surface`) is unaffected.

5.2. `app/profile/edit/page.tsx`: same pass as 5.1 — read the file first (not yet reviewed in this plan's research) and apply the same convention to whatever form/card chrome it has.

5.3. `components/AuthForm.tsx`: outer `bg-neutral` wrapper and the `bg-white` card get `dark:` pairs; heading/label/helper text colors (`text-gray-900`, `text-gray-600`, `text-gray-700`) get `dark:` pairs; leave the error state (`bg-red-50 border-red-200 text-red-700`) as a light-on-dark badge or add a `dark:bg-red-950 dark:border-red-900 dark:text-red-300` pair for consistency with the rest of the sweep.

## 6. Verification sweep

6.1. Grep for any remaining hardcoded light-only classes the sweep might have missed: `grep -rn "bg-white\|text-gray-900\|text-gray-800\|text-gray-700\|text-gray-600\|text-gray-500\|text-gray-400\|border-gray-100\|border-gray-200\|border-black/5\|border-black/10" app components` and confirm every match either has an adjacent `dark:` class on the same element or is deliberately excluded with a one-line reason (e.g. the SVG stroke in 4.5).

6.2. Manually resize a running `npm run dev` instance (or use browser devtools device sizes) at 375px, 768px, 1024px, and 1440px wide, in both themes, covering: dashboard (drawer open and closed), profile, profile edit. Confirm no horizontal scrollbar at any width, the drawer opens/closes and its backdrop dismisses it, and every panel/card recolors together when the theme toggles (no mixed light/dark panels on screen at once).

6.3. Update `README.md` and `Makefile` only if this phase changed a run command, env flag, or documented behavior (per the roadmap's Implementation Rule) — expected to be a no-op, since this phase adds no new scripts or env vars.

6.4. Confirm `app/specs/roadmap.md` Phase 7 entry (already written) matches what actually shipped; amend if scope shifted during implementation.
