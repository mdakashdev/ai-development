# HRMS

Scaffolding for the HRMS described in `../doc/HRMS-SRS.pdf`.

| Part     | Stack                                 | Port | Path        |
|----------|---------------------------------------|------|-------------|
| Backend  | NestJS 12 + Prisma 7 (PostgreSQL)     | 3000 | `backend/`  |
| Frontend | Nuxt 4 + TypeScript + Tailwind CSS v4 | 3001 | `frontend/` |

## Run

```bash
# 1. Database
createdb hrms

# 2. Backend  →  http://localhost:3000/api
cd backend
cp .env.example .env        # adjust DATABASE_URL
npm install
npm run prisma:generate
npm run start:dev

# 3. Frontend →  http://localhost:3001
cd frontend
npm install
npm run dev
```
