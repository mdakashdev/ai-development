# HRMS scaffold (SRS: ../doc/HRMS-SRS.pdf)

NestJS + Prisma (backend) · Nuxt 4 + TypeScript + Tailwind (frontend) · PostgreSQL

## Run
Backend (http://localhost:4000/api/v1/health, Swagger at /api/docs):
    cd backend && cp .env.example .env && npm run start:dev

Frontend (http://localhost:3000):
    cd frontend && cp .env.example .env && npm run dev

## Database (optional until you implement features)
Needs a Postgres matching DATABASE_URL in backend/.env, then:
    cd backend && npx prisma generate && npx prisma migrate dev --name init

Install note: backend deps need `npm install --legacy-peer-deps`.

## Docs (development approach: sprint by sprint)
- docs/design-system.md — tokens, components, patterns (live page: /design-system in dev)
- docs/sprint-workflow.md — how a sprint/user story is built, Definition of Done, story template
- docs/backlog.md — SRS → epics/stories, proposed sprints, navigation map
- frontend/CLAUDE.md — standing rules for AI-assisted work
