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

## Phase 6: Oleo-Inspired Redesign & Auth Suppression

- Suppress (do not delete) the auth stage: no route ever requires `/login` or `/register` while the gateway's auth endpoints don't exist yet; the app always enters on the mock user
- Scan and fully implement the layout in `app/inspo/original-concept.webp` (the authoritative reference for this phase, superseding the other `app/inspo/*.webp` files used for Phase 1): icon rail, secondary tab list, breadcrumb header, stat/overview card, audience card, growth chart card, content list card, and side metrics card
- Replace the current dashboard shell, navbar, and sidebar entirely with this layout — no leftover Phase 1 UI
- Retarget the mockup's 5 secondary tabs (originally social networks) to Niu-U's own mission: Goals, Progress, Achievements, Notifications, Discovery
- Adopt the expanded 5-token color palette (primary/secondary/accent/surface/neutral) defined in root `specs/conventions.md`, sampled from `original-concept.webp`, and update `tailwind.config.js`, `globals.css`, and every component that references the old 3-token palette

## Phase 7: Responsive Layout & Dark Mode Fix

- Fix the Phase 6 shell so it fits any screen width (phones through desktop) with no horizontal scroll: below the `lg` breakpoint, the tab sidebar becomes an off-canvas drawer (toggled from the breadcrumb header, with a backdrop); the icon rail stays visible at all widths
- Make the existing light/dark toggle actually change the app's appearance: add real `dark:` variants across the dashboard shell, icon rail, tab panel, breadcrumb header, every card in `components/cards.tsx`, and the profile/auth pages, instead of only recoloring the outer page background
- Add an inline theme-detection script in `app/layout.tsx` so there's no flash of the wrong theme on reload
- No new features, routes, or backend calls — layout and theming correction only, over the Phase 6 UI

## Phase 8: Rail Navigation & Mock Data

- Move the Notifications and Discovery entries out of the inner tab panel and into the outer icon rail, each represented by its own icon (the breadcrumb header's bell icon stays as a second entry point into Notifications)
- Make the outer icon rail collapsible, toggling between icon-only and icon+label, with the choice persisted like the theme
- Verify the light/dark toggle stays visible and functional through the rail changes
- Fill every dashboard tab and the profile pages with dummy data, served from new `lib/mock/*` functions shaped like future gateway calls, with thumbnails cycled from the images in `app/inspo/`

## Implementation Rule

Anytime a new task is run that implements a feature, if that feature has data that needs to be recorded in the Makefile or README.md then those files should be updated accordingly.