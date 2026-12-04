# Design System, Dashboard Shell & Authentication — Requirements

## Scope

Implement Phase 1 Foundation (MVP) features for the Next.js web app (`app/`):
1. **Design system color tokens** — integrate shared colors (`#DAB1DA`, `#FDFBD4`, `#ADEBB3`) from root `specs/conventions.md` into both `app/` and `mobile/`, with no hard-coded values in app-specific roadmap or tech-stack files.
2. **Dashboard shell** — landing page and dashboard shell inspired by `.webp` files in `app/inspo/`, using design system colors and Tailwind utilities.
3. **Authentication integration** — login and register screens connecting to the gateway's JSON/HTTP API, with JWT/session handling and auth-protected routes.

## Decisions

- **Single source of truth for colors**: Root `specs/conventions.md` (Design System section) holds all color definitions; both apps reference it.
- **app/ styling**: CSS custom properties in `globals.css` + Tailwind CSS utility classes.
- **mobile/ styling**: JavaScript/TypeScript color constants in `App.tsx` or a shared theme file.
- **Design inspiration**: `.webp` files in `app/inspo/` inform the landing page and dashboard layout (see `app/specs/roadmap.md`).
- **Authentication**: gateway-mediated JSON/HTTP API; JWT stored client-side; auth redirects handled in Next.js middleware or layout.
- **Feature directory rule**: Any YYYY-MM-DD-prefixed feature from any command goes into the service's `specs/` folder, not the root of the app.

## Context

- References `app/specs/mission.md` — web app is the dashboard hub, desktop-first, service-agnostic via gateway.
- References `app/specs/tech-stack.md` — Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS; styling aligned with shared design system.
- References `app/specs/roadmap.md` — Phase 1 includes design system tokens, dashboard shell, and authentication integration.
- Both apps follow conventions in root `specs/conventions.md`.
- The Implementation Rule (on all `roadmap.md` files) requires updating `Makefile` and `README.md` when feature data needs recording.

## Out of Scope

- User profile view and edit (Phase 1 item, deferred to a subsequent feature).
- Dark mode variants (Phase 4).
- Component library extraction.
- Mobile app screens beyond color constants and welcome screen styling.