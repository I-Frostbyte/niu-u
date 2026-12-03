# Design System Colors — Implementation Plan

## Task Group 1: Color Token Integration (app/)

1.1 Update `app/specs/tech-stack.md` to reference root `specs/conventions.md` for color tokens (remove any hard-coded values if present).
1.2 Update `app/app/globals.css` to define CSS custom properties for primary (`#ADEBB3`), secondary (`#DAB1DA`), and neutral (`#FDFBD4`) colors.
1.3 Update `app/app/layout.tsx` or page components to use the CSS custom properties where applicable.
1.4 Verify `app/specs/roadmap.md` references root conventions for colors (already done).

## Task Group 2: Color Token Integration (mobile/)

2.1 Update `mobile/specs/tech-stack.md` to reference root `specs/conventions.md` for color tokens.
2.2 Define color constants in `mobile/App.tsx` or a shared theme file using `#ADEBB3`, `#DAB1DA`, `#FDFBD4`.
2.3 Apply color constants to the welcome screen styles.

## Task Group 3: Cross-Cutting Updates

3.1 Update `Makefile` if any new tooling or targets are needed for color-related tasks (e.g., design token validation).
3.2 Update `README.md` to document the design system colors and how they are used across app and mobile.
3.3 Verify all `roadmap.md` files contain the Implementation Rule (already done).

## Task Group 4: Validation

4.1 Review `app/specs/mission.md` and `app/specs/tech-stack.md` for alignment with the implemented color tokens.
4.2 Confirm no hard-coded color values remain in `app/specs/roadmap.md` or `mobile/specs/roadmap.md`.
4.3 Run any available linting or type-checking on `app/` and `mobile/`.