# Backlog (derived from doc/HRMS-SRS.pdf)

Status: **proposal for review.** Nothing below is implemented except Sprint 0. Re-order freely; keep each story small enough to finish in a sprint.

## Sprint 0 — Foundation (this repo state)
- [x] Backend scaffold: NestJS + Prisma + Swagger, module folders per SRS §8.3, vitest, oxlint
- [x] Frontend scaffold: Nuxt 4 + Tailwind 4, layout shell (sidebar, breadcrumb, notifications bell), role-aware navigation mechanism
- [x] Design system: tokens, components, `/design-system` page, docs
- [ ] Frontend lint/format (ESLint + Prettier) and tests (vitest + @vue/test-utils) — NFR-08
- [ ] Docker Compose: frontend, backend, db, (reverse-proxy for prod) — NFR-09, SRS §8.1
- [ ] CI pipeline (lint, test, build) — NFR-08
- [ ] Prisma schema from SRS §5.1 + first migration + seed (roles, demo users)

## Proposed sprints
**S1 — Authentication & RBAC shell** (FR-AUTH-01…06): login page (email/employee ID + password), JWT + refresh, logout, session expiry, login throttling, change password, role-filtered nav, replace `useCurrentUser` stub. Adds: Login page, Settings (footer item).
**S2 — Minimal administration** (FR-ADM-01, 02): employees (create/edit/deactivate, assign role), leave types, holiday calendar. Adds nav: Employee Management → Employees; System Configuration → Leave Types, Holidays.
**S3 — Attendance (MVP)** (FR-ATT-01…10, FR-ALL-01…05): sign in/out with remarks, multiple sessions, Today's Attendance, All Attendances with filters/pagination/highlight, HR employee picker. Adds: Attendance → Today's Attendance, All Attendances.
**S4 — Dashboard** (FR-DASH-01…08): missed attendance, pending leave/WFH, holidays, today's status + quick sign in/out, leave balance, month summary; independent card loading. Needs S2, S3 (and S5 for pending counts).
**S5 — Leave & WFH (MVP)** (FR-LVR-01…07): leave request form with validation, WFH request, status list, cancel while pending, basic HR/Super Admin approve/reject. Adds: Leave Management → Leave Request.
**Full Version** (after MVP sign-off, SRS §4): 
- S6 Approval workflow engine (FR-WF-01…12) + Workflows admin
- S7 Leave Approve, Leave Report, Pending Approvals card (FR-LVA, FR-LVP, FR-DASH-09)
- S8 Reconciliations + Reconciliation Approval (FR-REC)
- S9 Attendance Report + exports (FR-RPT-A)
- S10 Device integration, Devices admin (FR-DEV), Departments (FR-ADM-F)
- S11 Notification centre, audit log (SRS §6.4, FR-ADM-F-06)

## Navigation map (add each entry only in the sprint shown)
| Menu | Roles (SRS §2.4) | Sprint |
|---|---|---|
| Dashboard | all | S0 (exists) |
| Employee Management → Employees | HR, Super Admin | S2 |
| Employee Management → Departments | HR, Super Admin | S10 |
| Workforce Management → Attendance → Today's Attendance | all | S3 |
| … → All Attendances | all | S3 |
| … → Reconciliations | all | S8 |
| … → Reconciliation Approval | Approver, HR, Super Admin | S8 |
| … → Attendance Report | Approver (team), HR, Super Admin | S9 |
| Workforce Management → Leave Management → Leave Request (incl. WFH) | all | S5 |
| … → Leave Approve | Approver, HR, Super Admin | S7 |
| … → Leave Report | Approver (team), HR, Super Admin | S7 |
| System Configuration → Leave Types, Holidays | HR, Super Admin | S2 |
| System Configuration → Workflows | Super Admin | S6 |
| System Configuration → Devices | HR, Super Admin | S10 |
| System Configuration → Audit Log | Super Admin | S11 |
| Footer → Settings (change password) | all | S1 |
| Bell → Notifications page | all | S11 |

Section headings ("Employee Management", "Workforce Management") follow the design references; "System Configuration" is the proposed home for admin config and can be renamed.

## Open questions from SRS §10 that block stories
Login identifier & SSO (S1) · sign-in restrictions by IP/geolocation — the reference shows "Location access required" (S3) · WFH approval in MVP (S5) · leave types/quotas/carry-forward (S2, S5) · fixed shifts for late/early/absent (S4, S9) · email notifications (S11) · reconciliation limits (S8).
