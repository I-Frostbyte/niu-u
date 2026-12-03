# Design System Colors — Validation

## Success Criteria

1. `app/specs/roadmap.md` contains no hard-coded color values (`#ADEBB3`, `#DAB1DA`, `#FDFBD4`); all color references point to root `specs/conventions.md`.
2. `mobile/specs/roadmap.md` contains no hard-coded color values; all color references point to root `specs/conventions.md`.
3. `app/app/globals.css` defines CSS custom properties for primary, secondary, and neutral colors matching `#ADEBB3`, `#DAB1DA`, `#FDFBD4`.
4. `mobile/App.tsx` (or a shared theme file) defines color constants matching `#ADEBB3`, `#DAB1DA`, `#FDFBD4`.
5. All `roadmap.md` files (app, mobile, users, endeavors, notifications, zeitgeist, gateway, root specs) contain the Implementation Rule about updating Makefile/README.md.
6. `app/specs/mission.md` and `app/specs/tech-stack.md` are consistent with the implemented color token approach.
7. `Makefile` and `README.md` updated if any feature data needed recording (per Implementation Rule).

## Merge Checklist

- [ ] No hard-coded color values in app or mobile roadmaps
- [ ] Color tokens defined in app CSS and mobile theme/constants
- [ ] All roadmaps contain Implementation Rule
- [ ] Design system documented in README.md
- [ ] Makefile updated if applicable