# Design System, Dashboard Shell & Authentication — Validation

## Success Criteria

1. `app/specs/roadmap.md` contains no hard-coded color values (`#DAB1DA`, `#FDFBD4`, `#ADEBB3`); all color references point to root `specs/conventions.md`.
2. `mobile/specs/roadmap.md` contains no hard-coded color values; all color references point to root `specs/conventions.md`.
3. `app/app/globals.css` defines CSS custom properties for primary, secondary, and neutral colors matching `#DAB1DA`, `#FDFBD4`, `#ADEBB3`.
4. `mobile/App.tsx` (or a shared theme file) defines color constants matching `#DAB1DA`, `#FDFBD4`, `#ADEBB3`.
5. `app/page.tsx` implements a landing page using design system colors and layout inspired by `app/inspo/*.webp`.
6. Dashboard shell renders with navigation, sidebar, and main content area using Tailwind utilities mapped to design system tokens.
7. Login and register pages exist and connect to gateway JSON/HTTP API endpoints.
8. JWT/session is stored on successful auth; unauthenticated users are redirected to login.
9. All `roadmap.md` files (app, mobile, users, endeavors, notifications, zeitgeist, gateway, root specs) contain the Implementation Rule.
10. All `tech-stack.md` files (app, mobile, users, endeavors, notifications, zeitgeist, gateway) contain the YYYY-MM-DD feature directory rule.
11. `app/specs/mission.md` and `app/specs/tech-stack.md` are consistent with the implemented approach.
12. `Makefile` and `README.md` updated if any feature data needed recording (per Implementation Rule).
13. Linting and type-checking pass on `app/` and `mobile/`.

## Merge Checklist

- [ ] No hard-coded color values in app or mobile roadmaps
- [ ] Color tokens defined in app CSS and mobile theme/constants
- [ ] Landing page and dashboard shell implemented with inspo-based design
- [ ] Login and register pages connected to gateway API
- [ ] Auth redirects and protected routes working
- [ ] All roadmaps contain Implementation Rule
- [ ] All tech-stack.md files contain YYYY-MM-DD feature directory rule
- [ ] Design system documented in README.md
- [ ] Makefile updated if applicable