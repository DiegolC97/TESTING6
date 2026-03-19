.PHONY: help build up down logs clean restart migrate test

help:
	@echo "Available commands:"
	@echo "  make build      - Build all Docker containers"
	@echo "  make up         - Start all services"
	@echo "  make down       - Stop all services"
	@echo "  make logs       - View logs"
	@echo "  make clean      - Remove all containers and volumes"
	@echo "  make restart    - Restart all services"
	@echo "  make migrate    - Run database migrations"
	@echo "  make test       - Run tests"

build:
	docker-compose build

up:
	docker-compose up -d

down:
	docker-compose down

logs:
	docker-compose logs -f

clean:
	docker-compose down -v
	rm -rf postgres-data

restart: down up

migrate:
	docker-compose exec backend alembic upgrade head

test:
	docker-compose exec backend pytest
	docker-compose exec frontend npm test

dev-backend:
	cd backend && source venv/bin/activate && uvicorn app.main:app --reload

dev-frontend:
	cd frontend && npm run dev
