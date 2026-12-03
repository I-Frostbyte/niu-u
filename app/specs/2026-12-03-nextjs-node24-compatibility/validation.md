# Validation: Next.js 15.2+ / React 19 / Node.js 24 Compatibility

## Success Criteria
All of the following must pass before this feature can be merged:

1. **`package.json`** declares `next: "^15.2.0"`, `react: "^19.0.0"`, `react-dom: "^19.0.0"`.
2. **`npm install`** completes without errors on Node.js v24.18.0.
3. **`next build`** exits with code 0 and produces a `.next/server/` directory.
4. **`next dev`** starts on Node.js v24.18.0 and accepts HTTP connections (not stuck on "Starting...").
5. All existing routes return HTTP 200: `/`, `/login`, `/register`, `/dashboard`, `/profile`, `/profile/edit`.
6. **`app/specs/tech-stack.md`** updated to reflect Next.js 15 and React 19.
7. Root `Makefile` updated: `dev-app`, `build-app`, `start-app` targets work with the new stack.
8. Root `README.md` updated: Node.js v24 requirement and new run commands documented.
9. Feature directory rule followed: all spec files live in `app/specs/2026-12-03-nextjs-node24-compatibility/`, not in the root of the app.
10. No hard-coded color values in roadmap or tech-stack — colors reference root `specs/conventions.md`.

## Merge Checklist
- [ ] Plan tasks 1–17 completed
- [ ] All 10 validation criteria pass
- [ ] `next build` produces `.next/server/` with all routes
- [ ] `next dev` serves pages on Node.js v24.18.0
- [ ] Makefile and README.md updated
- [ ] All changes committed to `main`