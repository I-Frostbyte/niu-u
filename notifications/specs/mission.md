# Notifications Service — Mission

The notifications service owns ingestion, normalization, and delivery of notification items from connected sources.

## Core Idea

Users connect external platforms (social media, calendar, email, etc.) and Niu-U imports, normalizes, and surfaces notification items in a unified inbox. The notifications service is responsible for:
- Connected source synchronization
- Notification item normalization (common schema)
- Filtering and muting rules
- Delivery to web and mobile clients
- Read/dismiss/snooze state management