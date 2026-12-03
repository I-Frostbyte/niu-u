# Users Service — Mission

The users service owns user identity, authentication, and profile management for Niu-U. It is the system of record for user accounts, credentials, and profile data.

## Core Idea

Every user of Niu-U has a single identity that spans all services. The users service is responsible for:
- User registration and authentication
- Profile management (name, avatar, preferences)
- Session and token management
- Connected source authorization (OAuth linking)

This service is the foundation upon which all other services build user context.