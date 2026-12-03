# Gateway Service — Roadmap

## Planned Features

### Phase 1 (MVP)
- [ ] HTTP/JSON endpoints for all gRPC services
- [ ] JWT authentication middleware
- [ ] Basic rate limiting
- [ ] Request/response logging

### Phase 2
- [ ] Request aggregation (fan-out to multiple services)
- [ ] Response caching
- [ ] API versioning

### Phase 3
- [ ] WebSocket support for real-time notifications
- [ ] GraphQL endpoint (optional)
- [ ] Advanced traffic management (canary, circuit breaker)

## Implementation Rule

Anytime a new task is run that implements a feature, if that feature has data that needs to be recorded in the Makefile or README.md then those files should be updated accordingly.