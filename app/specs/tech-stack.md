# Niu-U Web App — Tech Stack

## How It Fits

The web app is built with Next.js 15 (App Router), React 19, TypeScript, and Tailwind CSS. It consumes the gateway's JSON/HTTP API to fetch and display data from all microservices. Tailwind is configured with the project's design system colors:

- **Primary**: see `specs/conventions.md`
- **Secondary**: see `specs/conventions.md`
- **Neutral**: see `specs/conventions.md`

## Tech Choices

| Layer | Technology | Reason |
|-------|-----------|--------|
| Framework | Next.js 15 (App Router) | Server-side rendering, file-based routing, React Server Components, Node.js 24 compatible |
| Language | TypeScript | Type safety across the frontend stack |
| Styling | Tailwind CSS | Utility-first styling aligned with the shared design system |
| State | React hooks + SWR/React Query | Server state management for API data |
| Testing | Jest + React Testing Library | Unit and component testing |
| API Client | fetch / axios | Consumes gateway JSON/HTTP endpoints |

## Feature Directory Rule

Any feature, fix or update with the prefix YYYY-MM-DD that comes from any command must go into the specs folder of that service and not in the root of the app.