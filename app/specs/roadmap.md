# Niu-U Web App — Roadmap

## Design Inspiration

Refer to the `.webp` files in `app/inspo/` as a source of inspiration for the design:
- `006d2d6da8d2eddb209a0ad12d3fc6c3.webp`
- `c6d24c2e2b815eaa728991e2cfa3a62f.webp`
- `original-842f9338d7601d5b99a5721eb9a1b492.webp`

## Color Configuration

Color tokens are defined in the root `specs/conventions.md` (Design System section). Do not hard-code color values here — always reference the root conventions file.

- **Primary color**: see `specs/conventions.md`
- **Secondary color**: see `specs/conventions.md`
- **Neutral**: see `specs/conventions.md`

## Phase 1: Foundation (MVP)

- Project scaffold: Next.js 14, TypeScript, Tailwind CSS
- Design system tokens: integrate colors from root `specs/conventions.md`
- Landing page and dashboard shell (inspired by `app/inspo/*.webp`)
- Authentication integration (login/register via gateway)
- User profile view and edit

## Phase 2: Endeavors Integration

- Goals list and detail views
- Create and edit goals
- Progress entry logging and charts
- Achievements gallery

## Phase 3: Notifications & Discovery

- Notification center with read/unread states
- Connected sources management
- Discovery feed from Zeitgeist service
- Trending topics exploration

## Phase 4: Polish & Expansion

- Dark mode support
- Keyboard shortcuts and accessibility improvements
- Export and print functionality
- Mobile-responsive refinements for tablet

## Phase 5: Infrastructure & Node.js 24 Compatibility

- Upgrade Next.js from 14.2.0 to 15.2+ (Node.js 24 compatible)
- Upgrade React from 18 to 19
- Update TypeScript types (@types/react, @types/node)
- Verify `next build` and `next dev` run successfully on Node.js v24.18.0
- Update Makefile and README.md with new run commands

## Implementation Rule

Anytime a new task is run that implements a feature, if that feature has data that needs to be recorded in the Makefile or README.md then those files should be updated accordingly.