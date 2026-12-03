# Gateway Service — Mission

The gateway service is the client-facing HTTP/JSON edge service that routes requests to internal gRPC services.

## Core Idea

Clients (web and mobile) speak HTTP/JSON. Internal services speak gRPC. The gateway bridges the two, providing:
- HTTP/JSON API for clients
- Request routing to appropriate gRPC service
- Authentication and authorization enforcement
- Rate limiting and request transformation
- Response aggregation from multiple services