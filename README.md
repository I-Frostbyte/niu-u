# Niu-U

## Description

Niu-U is a personalized digital-life dashboard that brings selected parts of a user's online activity, planning, interests, goals, and lifestyle discovery into one configurable workspace. It is a web-first product with a planned mobile companion.

## What niu-u does

Niu-U provides one user-customized place to:
- Review selected social notifications from connected sources
- See planned activities and calendar items
- Discover interesting factual content (e.g., Wikipedia)
- Track goals and achievements
- Receive lifestyle suggestions (outfit ideas, nearby marketplace listings)

The web app (Next.js) is the initial product surface. A later Expo mobile app will emphasize timely notification handling, goals, achievements, and lifestyle features.

## Services

| Service | Responsibility |
|---------|---------------|
| `users` | Auth and identity/profile |
| `endeavors` | Goals, progress, and achievements |
| `notifications` | Notifications aggregation and delivery |
| `zeitgeist` | Discovery and social presence |
| `gateway` | JSON proxy/gateway — client-facing HTTP/JSON edge service routing to internal gRPC services |

Each microservice lives in its own folder under the repository root and follows the standard service structure defined in `specs/conventions.md`.

## Stack

- **Backend**: Go microservices, Protobuf/gRPC, JSON proxy/gateway
- **Database**: PostgreSQL with sqlc for type-safe data access
- **Web**: Next.js 15 (React 19) — dashboard shell, authentication, profile management. Requires Node.js v24.
- **Mobile**: React Native + Expo
- **API**: gRPC for service-to-service, HTTP/JSON via gateway for clients

### Design System Colors

Defined once in `specs/conventions.md` and shared across web and mobile:

| Role | Hex |
|------|-----|
| Primary | `#1B4D3E` |
| Secondary | `#BFE8D4` |
| Accent | `#F4C430` |
| Surface | `#FDFCF7` |
| Neutral | `#7FD9C0` |

### Web App Routes

| Route | Page |
|-------|------|
| `/` | Redirects to `/dashboard` |
| `/dashboard` | Oleo-style dashboard shell — icon rail, tab panel (Goals/Progress/Achievements/Notifications/Discovery), breadcrumb header, content cards |
| `/profile` | User profile view |
| `/profile/edit` | Profile editing |

`/login` and `/register` still exist on disk but are unlinked: the auth stage is suppressed until the `gateway`/`users` auth endpoints exist, so the app always enters directly on the mock user.


## Run it locally

Requires **Node.js v24** (Next.js 15 compatibility).

## Web app without backend (mock auth)

For local development without running any backend services, use the built-in mock authentication:

```bash
cd app
npm install
cp .env.local.example .env.local   # sets NEXT_PUBLIC_MOCK_AUTH=true
npm run dev                          # http://localhost:3000
```

With `NEXT_PUBLIC_MOCK_AUTH=true`, the app enters directly as `Demo User` (demo@niu-u.local) — there is no sign-in step. The dashboard, profile, and profile edit pages all work without a backend.

## Web app with backend (gateway running)

```bash
# Start the gateway (and any other services you need)
make run-gateway

# In another terminal, run the web app without mock auth
cd app
npm install
# .env.local should NOT have NEXT_PUBLIC_MOCK_AUTH=true
npm run dev                          # http://localhost:3000
```

## Run database migrations

# (see each service's db/migrations/ for SQL files)

# Start a service
cd users
go run cmd/users/main.go

## Test

```bash
# Test a Go service
cd users
go test ./...

# Test the web app
cd app
npm test

# Test the mobile app
cd mobile
npm test
```

## Spec-Driven Development

Every new app and service uses the `specs/` folder at the root to map out their structure before implementation begins.

- `specs/roadmap.md` — Path ahead and tasks to be done
- `specs/glossary.md` — Words across the spec and their meaning
- `specs/conventions.md` — Naming conventions and project structure

Each service also has its own `specs/` folder containing:
- `mission.md` — What's the core idea
- `tech-stack.md` — How it fits with the tech stack
- `roadmap.md` — What features are planned

## Hard rules

1. **Spec first**: No code is written without a corresponding spec document.
2. **External API access**: Must use supported official APIs, OAuth flows, and platform policies. Do not assume unrestricted access to private feeds or notifications.
3. **Privacy**: Data deletion must be complete across all services. Maintain a deletion workflow and test deletion end-to-end.
4. **Analytics guardrails**: Collect only events needed to improve product performance. Do not record notification body text, private messages, or sensitive content.
5. **TBD items**: Unconfirmed product decisions are marked TBD and must not be silently treated as settled requirements.
6. **Personalization**: Must be opt-in. Explain signals, provide dismiss/reset controls, and begin with simple rules.
7. **MVP focus**: Prioritize core daily dashboard, native activities, one feasible integration, and goal tracking. Defer broad marketplace features.
