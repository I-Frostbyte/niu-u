# Oleo Dashboard Redesign — Validation

How to confirm this phase is done and safe to merge. Run from `app/`.

## 1. Build and type safety

- `npm run build` (or `make build` if the Makefile wraps it) completes with no TypeScript or build errors.
- `npm run dev` starts cleanly on Node.js 24 with no console errors on first load.

## 2. Auth suppression

- Visiting `/` with a clean browser (no localStorage) lands directly in the dashboard shell — no redirect to, flash of, or link toward `/login` or `/register` anywhere in the rendered app.
- `grep -rn "href=\"/login\"\|href=\"/register\"" app components` (excluding `app/login/`, `app/register/`, `components/AuthForm.tsx` themselves) returns nothing — confirms no live navigation path reaches the suppressed pages.
- `app/login/page.tsx`, `app/register/page.tsx`, and `components/AuthForm.tsx` still exist on disk (suppressed, not deleted), and `lib/auth.tsx`'s gateway-backed `login`/`register` functions are unchanged.
- With `NEXT_PUBLIC_MOCK_AUTH=true` (the committed `.env.local.example` default), the app shows the mock user's name somewhere in the shell without any sign-in action.

## 3. Visual match to `original-concept.webp`

- Side-by-side with `app/inspo/original-concept.webp`: the icon rail, secondary tab panel, breadcrumb header, and the 5 main-content card shapes (stat/overview, bar-chart, line-chart, list, metrics) are all present in the same relative positions.
- The 5 secondary tabs read **Goals, Progress, Achievements, Notifications, Discovery** — not the mockup's original social-network names.
- Switching tabs swaps the main content area's cards and the breadcrumb label, without a full page reload (client-side tab state).
- The light/dark toggle in the icon rail visibly changes the theme.

## 4. Color tokens

- `grep -rn "#DAB1DA\|#FDFBD4\|#ADEBB3" app components specs` returns nothing anywhere in the repo (conventions.md already updated; this confirms no stale hex survived in code).
- `tailwind.config.js` defines exactly `primary`, `secondary`, `accent`, `surface`, `neutral`, matching the hex values in root `specs/conventions.md`.
- Every component uses Tailwind token classes (`bg-primary`, `text-accent`, etc.), never a raw hex color.

## 5. No leftover Phase 1 shell

- `components/DashboardShell.tsx`, `components/Navbar.tsx`, `components/Sidebar.tsx` either no longer exist or no longer contain the old fixed-navbar/`md:pl-64` layout — confirm by reading the final files, not just by their filenames.
- `app/profile/page.tsx` and `app/profile/edit/page.tsx` render inside the new shell, not the old one.

## 6. Docs stay in sync

- If any run command, env flag, or route changed, `README.md` and `Makefile` reflect it (Implementation Rule in `app/specs/roadmap.md`).
- `app/specs/roadmap.md` Phase 6 accurately describes what shipped.

## Merge bar

All of sections 1–5 must pass before this phase is considered done. Section 6 is required whenever its trigger condition (a changed command/flag/route) applies; otherwise it's a no-op check.
