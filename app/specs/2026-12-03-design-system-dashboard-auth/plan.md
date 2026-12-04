# Design System, Dashboard Shell & Authentication — Implementation Plan

## Task Group 1: Design System Color Tokens

1.1 Update `app/specs/tech-stack.md` to reference root `specs/conventions.md` for color tokens (remove hard-coded values).
1.2 Update `mobile/specs/tech-stack.md` to reference root `specs/conventions.md` for color tokens (remove hard-coded values).
1.3 Update `app/app/globals.css` to define CSS custom properties for primary (`#DAB1DA`), secondary (`#FDFBD4`), and neutral (`#ADEBB3`) colors.
1.4 Define color constants in `mobile/App.tsx` or a shared theme file using `#DAB1DA`, `#FDFBD4`, `#ADEBB3`.
1.5 Apply color constants to the welcome screen styles in `mobile/App.tsx`.
1.6 Update `app/app/layout.tsx` or page components to use the CSS custom properties where applicable.

## Task Group 2: Dashboard Shell (Landing Page + Dashboard)

2.1 Review `.webp` files in `app/inspo/` for design inspiration:
    - `006d2d6da8d2eddb209a0ad12d3fc6c3.webp`
    - `c6d24c2e2b815eaa728991e2cfa3a62f.webp`
    - `original-842f9338d7601d5b99a5721eb9a1b492.webp`
2.2 Implement landing page (`app/page.tsx`) using design system colors and inspo layout.
2.3 Implement dashboard shell with navigation, sidebar, and main content area.
2.4 Apply Tailwind utility classes mapped to design system color tokens.

## Task Group 3: Authentication Integration

3.1 Implement login page with email/password form.
3.2 Implement register page with email/password form.
3.3 Connect auth forms to gateway's JSON/HTTP API endpoints (login/register).
3.4 Handle JWT/session storage and redirect on successful auth.
3.5 Add auth-protected routes and redirect unauthenticated users to login.

## Task Group 4: Cross-Cutting Updates

4.1 Update `Makefile` if any new tooling or targets are needed (e.g., design token validation, auth setup).
4.2 Update `README.md` to document design system colors, dashboard shell, and auth integration.
4.3 Verify all `roadmap.md` files contain the Implementation Rule about updating Makefile/README.md.
4.4 Verify all `tech-stack.md` files contain the YYYY-MM-DD feature directory rule.

## Task Group 5: Validation

5.1 Review `app/specs/mission.md` and `app/specs/tech-stack.md` for alignment.
5.2 Confirm no hard-coded color values remain in `app/specs/roadmap.md` or `mobile/specs/roadmap.md`.
5.3 Run linting and type-checking on `app/` and `mobile/`.
5.4 Verify all three feature areas (colors, dashboard, auth) are implemented and functional.