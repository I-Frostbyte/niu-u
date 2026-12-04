# Responsive Layout & Dark Mode Fix — Validation

How to confirm this phase is done and safe to merge. Run from `app/`.

## 1. Build and type safety

- `npm run build` (or `make build` if the Makefile wraps it) completes with no TypeScript or build errors.
- `npm run dev` starts cleanly with no console errors on first load, in either theme.

## 2. Responsive shell — no overflow at any width

- Using browser devtools responsive mode (or an equivalent), load `/dashboard` at 375px, 390px (common phone widths), 768px (tablet), 1024px (the `lg` breakpoint), and 1440px+ (desktop). At none of these widths does the page show a horizontal scrollbar or clip any shell content (icon rail, header, main content).
- Repeat the same width sweep on `/profile` and `/profile/edit`.
- Below 1024px wide: `TabPanel` is not visible in-flow; a toggle button is visible in `BreadcrumbHeader` (`lg:hidden`); clicking it slides the tab panel in as a drawer with a visible backdrop; clicking the backdrop (or selecting a tab) closes it again.
- At 1024px and above: the toggle button is hidden, and `TabPanel` renders exactly as it did before this phase (always-visible, in-flow, no drawer/backdrop elements affecting layout).

## 3. Dark mode — actually changes the whole app

- With no `dark:` class pre-set, toggling the theme button in `IconRail` visibly recolors, together and consistently: the dashboard shell's outer frame, the icon rail, the tab panel (including the search input), the breadcrumb header, all five card types on the dashboard (stat/overview, audience/bar, growth/line, list, metrics — check at least one tab that renders each), the profile page's info cards, the profile-edit page, and the login/register auth form (even though currently unlinked, per Phase 6 suppression — load `/login` directly by URL to check).
- No panel is left in the "wrong" theme after a toggle — spot-check by screenshot or visual inspection that there's no mixed light/dark patchwork on screen.
- Reload the page after toggling to dark: there is no visible flash of light-mode colors before dark mode applies (confirms the inline script in `app/layout.tsx` runs before first paint).
- The preference persists across a full page reload and across navigating between `/dashboard` and `/profile`.
- `grep -rn "bg-white\|text-gray-900\|text-gray-800\|text-gray-700\|text-gray-600\|text-gray-500\|text-gray-400\|border-gray-100\|border-gray-200\|border-black/5\|border-black/10" app components` — every match either sits next to a `dark:` class on the same element, or is one of the deliberate exceptions called out in `plan.md` (e.g. the `GrowthCard` SVG stroke).

## 4. No regressions to Phase 6 behavior

- The app still enters directly on the mock user with no redirect to `/login` or `/register` (Phase 6's auth suppression is untouched).
- Dashboard tab switching (Goals/Progress/Achievements/Notifications/Discovery) still works, both above and below the `lg` breakpoint, and the breadcrumb label still updates with the active tab.
- The 5-token color palette (`primary`/`secondary`/`accent`/`surface`/`neutral`) is still visually present and recognizable in both themes — dark mode reads as a tonal shift, not a different app.

## 5. Docs stay in sync

- If any run command, env flag, or route changed, `README.md` and `Makefile` reflect it (Implementation Rule in `app/specs/roadmap.md`). Expected to be a no-op for this phase.
- `app/specs/roadmap.md` Phase 7 accurately describes what shipped.

## Merge bar

All of sections 1–4 must pass before this phase is considered done. Section 5 is required whenever its trigger condition (a changed command/flag/route) applies; otherwise it's a no-op check.
