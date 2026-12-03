# Design System Colors — Requirements

## Scope

Integrate the shared design system color palette (primary `#ADEBB3`, secondary `#DAB1DA`, neutral `#FDFBD4`) into the Next.js web app (`app/`) and React Native + Expo mobile app (`mobile/`). Color values are defined once in the root `specs/conventions.md` and referenced by both apps — no hard-coded values in app-specific roadmap or tech-stack files.

## Decisions

- **Single source of truth**: Root `specs/conventions.md` (Design System section) holds all color definitions.
- **app/**: Uses CSS custom properties in `globals.css` and references them in components.
- **mobile/**: Uses JavaScript/TypeScript color constants in a shared theme or directly in `App.tsx`.
- **Inspo**: Design direction informed by `.webp` files in `app/inspo/` (see `app/specs/roadmap.md`).

## Context

- References `app/specs/mission.md` — web app is the dashboard hub, desktop-first, service-agnostic via gateway.
- References `app/specs/tech-stack.md` — Next.js 14, Tailwind CSS, TypeScript; styling aligned with shared design system.
- Both apps follow the conventions in root `specs/conventions.md`.
- The Implementation Rule (added to all `roadmap.md` files) requires updating `Makefile` and `README.md` when feature data needs recording.

## Out of Scope

- Dark mode variants (planned for Phase 4).
- Component library extraction.
- Mobile app navigation or networking changes beyond color application.