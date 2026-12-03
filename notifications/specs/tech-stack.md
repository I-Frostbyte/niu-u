# Notifications Service — Tech Stack

## How It Fits

- **Language**: Go
- **API**: gRPC (service-to-service), HTTP/JSON via gateway (client-facing)
- **Database**: PostgreSQL (dedicated schema or database)
- **Persistence**: sqlc generated from SQL queries
- **Proto**: `protobuf/notifications.proto` → generated code in `grpc/notificationssgrpc/`

## Integration Points

- Consumed by: gateway, web app, mobile app
- Depends on: users (for user context and connected source auth)
- Publishes to: endeavors (goal reminders), zeitgeist (activity signals)