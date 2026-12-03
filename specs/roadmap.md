# Niu-U Roadmap

This document outlines the path ahead and tasks to be done for the niu-u project.

## Overview

Niu-U is a personalized digital-life dashboard that brings selected parts of a user's online activity, planning, interests, goals, and lifestyle discovery into one configurable workspace.

## Phase 0 — Feasibility & Foundations

- [ ] Provider API research (Wikipedia, calendar providers, social platforms)
- [ ] Threat model and security review
- [ ] Architecture decisions (microservice boundaries, API contracts)
- [ ] Repository and tooling setup (this PRD, .gitignore, Makefile)
- [ ] CI pipeline configuration
- [ ] Database baseline (PostgreSQL schema, sqlc setup)
- [ ] Protobuf conventions and .proto file standards
- [ ] UI prototype for web dashboard

**Exit criteria:** Provider capability matrix approved; gateway and auth approach selected; MVP scope frozen; development environment reproducible.

## Phase 1 — Core Web MVP

- [ ] Identity/profile service (users)
- [ ] Dashboard shell (Next.js web app)
- [ ] Native calendar activities
- [ ] Goals, progress, and achievements (endeavors)
- [ ] Wikipedia discovery (zeitgeist)
- [ ] Notifications aggregation (notifications)
- [ ] JSON proxy/gateway (gateway)

**Exit criteria:** Core daily dashboard functional; native activities working; one feasible integration live; goal tracking operational.

## Phase 2 — Mobile Companion

- [ ] React Native + Expo mobile app
- [ ] Timely notification handling
- [ ] Goals and achievements mobile views
- [ ] Lifestyle discovery mobile views

**Exit criteria:** Mobile app released to beta testers; notification handling validated on-device.

## Phase 3 — Lifestyle & Marketplace

- [ ] Outfit ideas and nearby marketplace listings
- [ ] Broader provider integrations
- [ ] Advanced personalization rules

**Exit criteria:** Lifestyle features released; marketplace data sourced and validated.

## Ongoing

- [ ] Privacy and compliance reviews
- [ ] Data deletion workflow
- [ ] Reliability and performance monitoring
- [ ] Documentation updates

## Implementation Rule

Anytime a new task is run that implements a feature, if that feature has data that needs to be recorded in the Makefile or README.md then those files should be updated accordingly.