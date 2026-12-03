# Makefile for niu-u
# Targets will be added as the project evolves
#
# NOTE: Web app requires Node.js v24 (Next.js 15 compatibility).
# If next build fails with memory issues, set: export NODE_OPTIONS="--max-old-space-size=8192"

.PHONY: help dev dev-app-mock build start install test lint clean

# Default target
help:
	@echo "niu-u Makefile"
	@echo ""
	@echo "Web app (app/):"
	@echo "  make install-app    Install web app dependencies"
	@echo "  make dev-app        Run web app in development mode (requires backend)"
	@echo "  make dev-app-mock   Run web app with mock auth (no backend needed)"
	@echo "  make build-app      Build web app for production"
	@echo "  make start-app      Start web app production server"
	@echo "  make test-app       Run web app tests"
	@echo "  make lint-app       Run web app linter"
	@echo ""
	@echo "Mobile app (mobile/):"
	@echo "  make install-mobile   Install mobile app dependencies"
	@echo "  make dev-mobile       Run mobile app in development mode"
	@echo ""
	@echo "Go services:"
	@echo "  make run-users       Run users service"
	@echo "  make run-endeavors   Run endeavors service"
	@echo "  make run-notifications  Run notifications service"
	@echo "  make run-zeitgeist   Run zeitgeist service"
	@echo "  make run-gateway     Run gateway service"

# Web app targets
install-app:
	cd app && npm install

dev-app:
	cd app && npm run dev

dev-app-mock:
	cd app && cp .env.local.example .env.local && npm run dev

build-app:
	cd app && npm run build

start-app:
	cd app && npm run start

test-app:
	cd app && npm test

lint-app:
	cd app && npm run lint

# Mobile app targets
install-mobile:
	cd mobile && npm install

dev-mobile:
	cd mobile && npx expo start

# Go service targets
run-users:
	cd users && go run cmd/users/main.go

run-endeavors:
	cd endeavors && go run cmd/endeavors/main.go

run-notifications:
	cd notifications && go run cmd/notifications/main.go

run-zeitgeist:
	cd zeitgeist && go run cmd/zeitgeist/main.go

run-gateway:
	cd gateway && go run cmd/gateway/main.go