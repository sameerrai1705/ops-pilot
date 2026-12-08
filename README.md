# OpsPilot

AI-powered order and supply-chain intelligence platform. This repository starts as a modular Spring Boot application and React frontend, with infrastructure dependencies provisioned through Docker Compose.

## Prerequisites
- Java 21
- Maven 3.9+
- Node.js 20+
- Docker Desktop / Docker Engine with Compose

## Start infrastructure
From the repository root:

```bash
docker compose up -d
```

Services:
- MySQL: `localhost:3306` (database `opspilot`)
- Redis: `localhost:6379`
- Kafka: `localhost:9092`
- PostgreSQL + pgvector: `localhost:5433` (database `opspilot_ai`)
- Prometheus: `http://localhost:9090`
- Grafana: `http://localhost:3000` (local development credentials: `admin` / `admin_dev_password`)

These credentials are for local development only. Replace them before any shared or production deployment.

## Run backend

```bash
cd backend
mvn spring-boot:run
```

Health endpoint: `http://localhost:8080/api/v1/health`
Actuator: `http://localhost:8080/actuator/health`

## Run frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend: `http://localhost:5173`

## Current scope
This is the infrastructure and application skeleton only. Authentication, business modules, database migrations, Kafka event contracts, AI workflows, and production deployment hardening will be implemented incrementally.
