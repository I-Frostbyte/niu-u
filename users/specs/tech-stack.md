# Users Service — Tech Stack

## How It Fits

- **Language**: Go
- **API**: gRPC (service-to-service), HTTP/JSON via gateway (client-facing)
- **Database**: PostgreSQL (dedicated schema or database)
- **Persistence**: sqlc generated from SQL queries
- **Proto**: `protobuf/users.proto` → generated code in `grpc/userssgrpc/`

## Integration Points

- Consumed by: gateway, endeavors, notifications, zeitgeist
- Depends on: PostgreSQL, external OAuth providers (for connected sources)

## Feature Directory Rule

Any feature, fix or update with the prefix YYYY-MM-DD that comes from any command must go into the specs folder of that service and not in the root of the app.