# Zeitgeist Service — Tech Stack

## How It Fits

- **Language**: Go
- **API**: gRPC (service-to-service), HTTP/JSON via gateway (client-facing)
- **Database**: PostgreSQL (dedicated schema or database)
- **Persistence**: sqlc generated from SQL queries
- **Proto**: `protobuf/zeitgeist.proto` → generated code in `grpc/zeitgeistsgrpc/`

## Integration Points

- Consumed by: gateway, web app, mobile app
- Depends on: users (for user context and preferences)
- Publishes to: notifications (discovery alerts)