# Sprint workflow

Scope per sprint = a small set of **user stories**. Nothing outside the sprint's stories is built — no extra pages, no extra menu items.

## Steps for each story
1. **Read** the story, its SRS references and `docs/design-system.md`.
2. **Plan** the screen using existing components. List any new component needed (rare).
3. **Backend** (if needed): module under `backend/src/<module>`, DTO validation, Swagger, role guard, unit/e2e test.
4. **Frontend**: page in `frontend/app/pages`, built only from design-system components; API via `useApi`.
5. **Navigation**: add the entry to `frontend/app/composables/useNavigation.ts` with `roles` per SRS §2.4. This is the only place nav changes.
6. **Design check**: compare with the references and `/design-system`; if a new pattern was introduced, add it to `/design-system` and `docs/design-system.md`.
7. **Verify**: `npm run build` (frontend), `npm test` / `npm run lint` (backend), manual walkthrough of the acceptance criteria per role.

## Definition of Done
- Acceptance criteria met for each role named in the story
- Page uses design-system components only; matches references; responsive; keyboard accessible
- Loading, empty and error states present
- RBAC enforced on the API (client guard is UX only)
- Tests added; lint/build green
- Nav entry added (and only that)

## User story template
```
### US-<id>: <title>
As a <role>, I want <capability> so that <benefit>.
SRS: FR-xxx-nn, …            Sprint: S<n>            Roles: …
UI pattern: form | list page | dashboard cards | detail   (components: …)
Acceptance criteria
- [ ] …
API: METHOD /path (SRS §6.2)
Out of scope: …
```

## Prompting an AI assistant for a sprint
Give it: the story block, the instruction "build only this story using docs/design-system.md; add only its nav entry; do not create other pages". The assistant reads `frontend/CLAUDE.md` for the standing rules.
