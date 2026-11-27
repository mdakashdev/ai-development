# Frontend rules (Nuxt 4 + Tailwind 4)

- Work **one user story at a time** (see `../docs/sprint-workflow.md`). Never generate pages or nav items for stories that were not requested.
- UI must match `../doc/follow-design.png` and `../doc/example-design.png`. Build only from components listed in `../docs/design-system.md`; no raw colours/sizes in pages. New shared pattern ⇒ add component + `/design-system` entry + doc update.
- Navigation lives only in `app/composables/useNavigation.ts`. Add only the entry the current story needs, with `roles` from SRS §2.4. The planned map is in `../docs/backlog.md`.
- Requirements come from `../doc/HRMS-SRS.pdf`; cite FR ids in code comments/TODOs. Server sets timestamps; all times UTC, shown in org time zone.
- API access via `useApi`; RBAC must also be enforced by the backend.
- `_archive/` is reference only; do not import from it.
