# Gateway Service — Tech Stack

## How It Fits

- **Language**: Go
- **API**: HTTP/JSON (client-facing), gRPC (internal routing)
- **Database**: PostgreSQL (for API keys, rate limit state, routing config)
- **Persistence**: sqlc generated from SQL queries
- **Proto**: `protobuf/gateway.proto` → generated code in `grpc/gatewaysgrpc/`

## Integration Points

- Consumed by: web app (Next.js), mobile app (React Native + Expo)
- Routes to: users, endeavors, notifications, zeitgeist

## Feature Directory Rule

Any feature, fix or update with the prefix YYYY-MM-DD that comes from any command must go into the specs folder of that service and not in the root of the app.