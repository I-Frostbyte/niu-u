# Requirements: Next.js 15.2+ / React 19 / Node.js 24 Compatibility

## Scope
Upgrade the Niu-U web app (`app/`) from Next.js 14.2.0 / React 18 to Next.js 15.2+ / React 19 so that the application builds and runs on Node.js v24.18.0. The dev server must start successfully and serve all existing routes (`/`, `/login`, `/register`, `/dashboard`, `/profile`, `/profile/edit`).

## Decisions
- **Next.js 15.2+** (selected over Next.js 14 with nvm workaround): Maximum forward compatibility with Node.js v24.18.0; no version-manager dependency.
- **React 19**: Paired with Next.js 15 as the officially supported React version.
- **Feature directory**: `app/specs/2026-12-03-nextjs-node24-compatibility/` per the YYYY-MM-DD feature directory rule in `app/specs/tech-stack.md`.
- **Colors**: Continue referencing root `specs/conventions.md` design system (`#DAB1DA`, `#FDFBD4`, `#ADEBB3`) — no hard-coded values.

## Context
- Reference: `app/specs/mission.md` — web app is the dashboard hub, desktop-first, service-agnostic via gateway.
- Reference: `app/specs/tech-stack.md` — current stack is Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS.
- Problem: Next.js 14.2.0 dev server hangs on Node.js v24.18.0 (stuck on "Starting...", never accepts connections). Production build also fails to emit `.next/server/`.
- This work is infrastructure: it does not change user-facing features, only the underlying framework versions.

## Out of Scope
- No new UI pages or components.
- No changes to microservices, protobuf, or gateway.
- No changes to mobile app (`mobile/`).