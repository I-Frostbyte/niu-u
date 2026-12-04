# Niu-U Naming Conventions

## Repository Layout

```
niu-u/
├── app/                    # Next.js web application
├── mobile/                 # React Native + Expo mobile application
├── protobuf/               # .proto definition files
├── grpc/                   # Generated gRPC code
│   ├── userssgrpc/
│   ├── endeavorssgrpc/
│   ├── notificationssgrpc/
│   ├── zeitgeistsgrpc/
│   └── gatewaysgrpc/
├── users/                  # Auth and identity/profile microservice
├── endeavors/              # Goals/progress/achievements microservice
├── notifications/          # Notifications microservice
├── zeitgeist/              # Discovery and social presence microservice
├── gateway/                # JSON proxy/gateway microservice
├── specs/                  # Project-wide specifications
│   ├── roadmap.md
│   ├── glossary.md
│   └── conventions.md
├── .gitignore
├── Makefile
└── README.md
```

## Microservice Folder Structure

Each Go service follows this structure:

```
{service_name}/
├── cmd/
│   └── {service_name}/
│       └── main.go         # Service entry point
├── db/
│   ├── migrations/         # Database migration files
│   ├── query/              # SQL queries for sqlc
│   └── sqlc/               # sqlc generated code and config
├── internal/               # Service layer (private implementation)
└── specs/                  # Service constitution
    ├── mission.md          # Core idea of the service
    ├── tech-stack.md       # How it fits with the tech stack
    └── roadmap.md          # Planned features for the service
```

## Naming Rules

- **Service folders**: lowercase, single word (e.g., `users`, `endeavors`, `notifications`, `zeitgeist`, `gateway`)
- **Service binary**: same as folder name (e.g., `users`, `endeavors`)
- **gRPC generated code**: `{service_name}sgrpc` (e.g., `userssgrpc`, `endeavorssgrpc`)
- **Proto files**: `{service_name}.proto` stored in `protobuf/`
- **Go packages**: lowercase, matching service name
- **Database migrations**: numbered sequentially (e.g., `0001_initial.up.sql`)
- **APIs**: gRPC for service-to-service, HTTP/JSON via gateway for clients

## App & Mobile Conventions

- `app/` — standard Next.js application structure (no Go service conventions)
- `mobile/` — standard React Native + Expo project structure (no Go service conventions)
- Both apps reference the root `specs/` folder for project-wide roadmap and conventions

## Design System

The app and mobile projects share a common color palette, sampled from `app/inspo/original-concept.webp`:

- **Primary color**: `#1B4D3E` — deep forest green; primary actions, the icon rail, active nav states
- **Secondary color**: `#BFE8D4` — soft mint green; secondary actions, subtle highlights, hover states
- **Accent color**: `#F4C430` — gold; active-state badges, callouts, the one highlighted icon per view
- **Surface color**: `#FDFCF7` — warm off-white; card and panel backgrounds, main content surfaces
- **Neutral**: `#7FD9C0` — mint teal; page background and neutral containers behind the app frame

## Specification-Driven Development

Every new app and service uses the `specs/` folder at the root to map out their structure before implementation begins.