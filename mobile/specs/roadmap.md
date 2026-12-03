# Niu-U Mobile App — Roadmap

## Color Configuration

Color tokens are defined in the root `specs/conventions.md` (Design System section). Do not hard-code color values here — always reference the root conventions file.

- **Primary color**: see `specs/conventions.md`
- **Secondary color**: see `specs/conventions.md`
- **Neutral**: see `specs/conventions.md`

## Phase 1: Foundation (MVP)

- Project scaffold: Expo SDK 50, TypeScript, React Native
- Design system tokens: integrate colors from root `specs/conventions.md`
- Authentication screens (login/register via gateway)
- Home dashboard with goal overview
- Quick progress logging

## Phase 2: Endeavors Integration

- Goals list with swipe actions
- Create goals from mobile
- Progress entry with photo/note support
- Achievements badges view

## Phase 3: Notifications & Discovery

- Push notifications via Expo
- Notification center with read/unread states
- Connected sources setup (OAuth flows)
- Discovery feed from Zeitgeist service

## Phase 4: Polish & Expansion

- Dark mode support
- Widgets and quick actions
- Offline-first syncing
- Accessibility improvements (VoiceOver, TalkBack)

## Implementation Rule

Anytime a new task is run that implements a feature, if that feature has data that needs to be recorded in the Makefile or README.md then those files should be updated accordingly.