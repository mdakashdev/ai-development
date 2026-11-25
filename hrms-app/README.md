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
