# Niu-U Mobile App — Tech Stack

## How It Fits

The mobile app is built with React Native (Expo SDK 50), TypeScript, and communicates with the gateway's JSON/HTTP API. It follows the same design system as the web app:

- **Primary**: `#ADEBB3`
- **Secondary**: `#DAB1DA`
- **Neutral**: `#FDFBD4`

## Tech Choices

| Layer | Technology | Reason |
|-------|-----------|--------|
| Framework | React Native + Expo | Cross-platform (iOS, Android, web), managed workflow |
| Language | TypeScript | Type safety across the mobile stack |
| Styling | React Native StyleSheet + Tailwind-like utility approach | Consistent styling with shared design system colors |
| Navigation | Expo Router | File-based routing, native navigation feel |
| State | React hooks + Zustand/Redux | Local state and async storage |
| Storage | Expo SecureStore + AsyncStorage | Secure token storage and local caching |
| Testing | Jest + React Native Testing Library | Unit and component testing |
| API Client | fetch / axios | Consumes gateway JSON/HTTP endpoints |

## Feature Directory Rule

Any feature, fix or update with the prefix YYYY-MM-DD that comes from any command must go into the specs folder of that service and not in the root of the app.