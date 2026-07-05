# Universal Mobile Platform (UMP)

Welcome to the Universal Mobile Platform (UMP). UMP is an enterprise-grade, cloud-native orchestration platform designed to streamline, diagnose, and execute mobile application builds (React Native, Flutter, iOS Native, Android Native) at scale. 

UMP acts as a "Moat" for developer velocity—providing instant local dependency diagnostics via a unified CLI, and offloading heavy compilation processes to ephemeral, secure cloud runners.

## 🚀 Core Features

- **The CLI Moat (`mobile doctor`):** A powerful local agent that parses `build.gradle`, `Podfile`, and `package.json` to instantly diagnose dependency conflicts against a cloud intelligence matrix before a build is ever triggered.
- **AI-Powered Diagnostics:** Failed builds trigger a secure pipeline that strips PII/Secrets from the logs and feeds the stack trace to an LLM for actionable fixes.
- **Isolated Cloud Builders:** Ephemeral, zero-trust runners. Android builds are isolated in EKS Kubernetes Pods, while iOS builds utilize dynamically provisioned macOS virtual machines (via MacStadium/Orka) with in-memory certificate injection.
- **Enterprise Multi-Tenancy:** Robust Role-Based Access Control (RBAC), SSO integration, and decentralized WORM (Write Once Read Many) Audit Logging for strict SOC2, HIPAA, and GDPR compliance.

## 🏗️ Architecture & Structure

This project is an advanced **Monorepo** managed by **Turborepo** and **NPM Workspaces**. It strictly follows a microservice architecture, emphasizing decoupled databases and event-driven consistency via Kafka.

### Folder Structure

```text
open_source_ump/
├── apps/
│   ├── web/                     # Next.js Web Dashboard (React, Tailwind, Redux)
│   ├── cli/                     # The UMP Developer CLI Tool
│   ├── api-gateway/             # Express.js API Gateway (Routing & Rate Limiting)
│   ├── service-auth/            # Microservice: Identity, SSO, RBAC
│   ├── service-build/           # Microservice: Orchestration, Queueing, Artifacts
│   └── service-project/         # Microservice: Repos, Tech Stacks, Env Vars
│
├── packages/                    # Shared dependencies across the monorepo
│   ├── types/                   # Shared TypeScript interfaces (API Contracts)
│   ├── ui/                      # Shared React component library
│   ├── logger/                  # Universal structured logger (Winston/Pino)
│   └── config-*/                # Shared configs (Jest, ESLint, TypeScript)
│
└── infrastructure/              # Infrastructure as Code & Docker
    ├── docker/                  # Multi-stage Dockerfiles (Distroless/Alpine)
    └── terraform/               # AWS IaC (EKS, RDS, MSK, KMS)
```

### Database-per-Service
We enforce strict microservice boundaries. There is no single monolithic database. Instead, `service-auth`, `service-build`, and `service-project` each contain their own `prisma/schema.prisma` and connect to isolated logical databases within PostgreSQL. Cross-service data consistency is achieved asynchronously using a Kafka Event Bus (e.g., handling a `ProjectDeleted` event).

## 🛠️ Commands & Usage

### 1. Local Development (Dev)
To run the full stack locally with hot-reloading:

```bash
# 1. Start the local infrastructure (PostgreSQL, Redis, Kafka)
docker compose -f infrastructure/docker/docker-compose.dev.yml up -d

# 2. Install monorepo dependencies
npm install

# 3. Generate Prisma Clients for all microservices
npx turbo run db:generate

# 4. Push database schemas to your local Postgres
npx turbo run db:push

# 5. Start the Next.js frontend and all Express microservices concurrently
npx turbo run dev
```

### 2. Testing (Test)
We enforce a strict Testing Pyramid (Unit, Integration, E2E) across all services.

```bash
# Run blazing fast Unit Tests (Turborepo smart caching enabled)
npx turbo run test

# Run API Integration Tests (Requires ephemeral test databases)
docker compose -f infrastructure/docker/docker-compose.test.yml up -d
npx turbo run test:integration
```

### 3. Production Builds (Prod)
When building for production, we utilize Turborepo's `prune` feature combined with Multi-Stage Dockerfiles to create highly optimized, non-root Distroless images.

```bash
# Compile all TypeScript to optimized JavaScript
npx turbo run build

# Simulate a production Docker deployment locally
docker compose -f infrastructure/docker/docker-compose.prod.yml up --build -d
```

## 🔒 Production Deployment Flow (CI/CD)

The repository uses **GitHub Actions** (`.github/workflows/ci.yml`) for automated deployments:
1. **Lint & Test:** Turborepo analyzes the Git Diff and *only* tests the specific microservices that were modified in the Pull Request.
2. **Integration Verification:** Ephemeral databases are spun up within the GitHub Action runner to execute strict API contract tests.
3. **Build & Push:** The `Dockerfile.microservice` and `Dockerfile.web` are built and pushed to Amazon Elastic Container Registry (ECR).
4. **GitOps (ArgoCD):** Once the images are pushed, ArgoCD automatically detects the new tags and executes zero-downtime rolling updates across the Amazon EKS cluster.
