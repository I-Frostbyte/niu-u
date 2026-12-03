# Plan: Next.js 15.2+ / React 19 / Node.js 24 Compatibility

## Task Group 1: Dependency Upgrade
1. Update `package.json`: `next` → `^15.2.0`, `react` → `^19.0.0`, `react-dom` → `^19.0.0`
2. Update `devDependencies`: `@types/react` → `^19.0.0`, `@types/react-dom` → `^19.0.0`
3. Remove `node_modules/` and `package-lock.json`, run `npm install`

## Task Group 2: Configuration & Breaking Changes
4. Review Next.js 15 App Router breaking changes (cache APIs, `async` headers/cookies, etc.)
5. Update `next.config.js` if required by Next.js 15
6. Update `tailwind.config.js` and `postcss.config.js` if any peer dependency changes require it
7. Update TypeScript configuration (`tsconfig.json`) if Next.js 15 introduces new strictness

## Task Group 3: Code Compatibility Fixes
8. Audit `app/lib/auth.ts`, `app/lib/api.ts`, and all route/page files for React 19 / Next.js 15 incompatibilities
9. Fix any `cache` import removals, `async` rendering changes, or Server Component API changes
10. Ensure all components compile under React 19 types

## Task Group 4: Build & Runtime Verification
11. Run `next build` — must exit with code 0 and produce `.next/server/` output
12. Run `next dev` on Node.js v24.18.0 — dev server must start and respond to HTTP requests
13. Verify all routes load: `/`, `/login`, `/register`, `/dashboard`, `/profile`, `/profile/edit`

## Task Group 5: Documentation & Cross-Cutting Updates
14. Update `app/specs/tech-stack.md` — change Next.js 14 → Next.js 15, React 18 → React 19
15. Update root `Makefile` — ensure `dev-app`, `build-app`, `start-app` targets work with new stack
16. Update root `README.md` — reflect new version requirements (Node.js 24, Next.js 15, React 19)

## Task Group 6: Final Validation
17. Run all validation checks from `validation.md`
18. Commit all changes