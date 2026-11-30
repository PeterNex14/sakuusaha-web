# SakuUsaha Web (Owner Dashboard)

Independent Next.js 16 (App Router, React 19, TypeScript, Tailwind CSS v4) owner dashboard for **SakuUsaha**.

> Product PRD, OpenSpec plans, and `contracts/openapi.yaml` live in the planning hub repo: [`PeterNex14/sakuusaha`](https://github.com/PeterNex14/sakuusaha).

## Quick Start

### Option A: Docker Compose
```bash
docker compose up --build
# Open http://localhost:3000
```

### Option B: Native Dev Server (Hot-Reload)
```bash
cp .env.example .env.local
pnpm install
pnpm dev
```

## Checks & Build
```bash
pnpm lint
pnpm typecheck
pnpm build
```

## Workflow & Releases
- Standard GitHub Flow: short-lived feature branch → PR to `main`.
- Releases: clean Semantic Versioning via GitHub Releases (`v0.1.0`, `v0.2.0`, `v1.0.0`).
