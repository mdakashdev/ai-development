# HRMS Design System

Source of truth: `doc/follow-design.png` (dashboard) and `doc/example-design.png` (Today's Attendance).
Live reference: run the frontend in dev and open **/design-system**. Code: `frontend/app/assets/css/main.css` (tokens) and `frontend/app/components/`.

## Rule zero
Every page is assembled from the components below. **Do not** write one-off colours, font sizes or spacing in a page.
If a sprint needs something that does not exist: add it to `components/` + `/design-system` page + this doc **in the same change**, using existing tokens.

## Tokens (measured from the references)
| Token | Value |
|---|---|
| Font | Inter (variable), via `@fontsource-variable/inter` |
| Heading / strong text | slate-800 |
| Body / labels | slate-600 · muted slate-500 · placeholder slate-400 |
| Border | slate-200 (inputs: slate-300) · surface-subtle slate-50 |
| Primary action | slate-700 bg, white text (`UiButton` primary) |
| Outline action | blue-500 border, blue-600 text (`outline`) |
| Soft action | emerald-100 bg, emerald-600 text (`soft`) |
| Focus ring / active child | blue-700 |
| Error (derived, not in references) | red-500 border, red-600 message |
| Radii | cards `rounded-2xl`, inner panels `rounded-xl`, inputs/buttons `rounded-md`, nav items `rounded-lg` |
| Shadow | `shadow-sm` on cards only |
| Sidebar | 316px (76px collapsed), white, 1px slate-200 border |
| Type scale | page title 30/bold · card title 20/semibold · nav + labels 16/semibold · body 16 · table/input 15 · table header 13/medium · section label 12 uppercase |
| Content padding | `px-6`, page top `pt-5` (dashboard `pt-[54px]`), breadcrumb row then title |

## Components
| Need | Use |
|---|---|
| Page title block (title, subtitle, divider, optional badge/actions) | `PageHeader` |
| Breadcrumb `Dashboard > Page` | automatic from `useNavigation` via layout |
| Card / panel | `UiCard` |
| Buttons | `UiButton` variants `primary`, `outline`, `soft`, `ghost` |
| Form field | `UiField` (label, required, hint, error) wrapping `UiInput` / `UiSelect` / `UiTextarea` / `UiCheckbox` |
| Table | `UiDataTable` (search, sort, pagination, loading/empty/error) |
| List page | `ResourcePage` (header + `#filters` + table, `#actions`, `#cell-<key>`) |
| Dashboard metric | `StatCard` (tones red, amber, orange, violet, green, blue) |
| Dashboard panel with load/error state | `DashCard` |
| Request/attendance status | `StatusBadge` (SRS §5.2 values) |
| Tabs / notice / dropdown | `UiTabs` / `UiNotice` / `UiDropdown` |
| Icons | `AppIcon` (add a path to its map; lucide-style, stroke 1.75) |

## Patterns
**Forms** — one `UiCard` (`p-6`), fields stacked with `space-y-5`, each in `UiField`; actions right-aligned (`ghost` cancel, `primary` submit). Validate on submit, then on change; show `error` on the field and set `invalid`. Server errors go in a `role="alert"` line above the actions.
**List pages** — `ResourcePage` with filters in `#filters` (date range, status, employee as the story needs), primary create action via `action-label`, status cells through `StatusBadge`, empty text "No data available" unless the story specifies another.
**Dashboard cards** — each card is independent (`state: loading | error | ready` + retry), per FR-DASH-08.
**Today's Attendance style detail pages** — header, info row + two bordered `rounded-xl` panels, then a titled `UiCard` containing a `bare` `UiDataTable`.

## Responsive & a11y (SRS §6.1)
Sidebar becomes a drawer below `lg`; tables scroll horizontally. All controls keyboard reachable, visible focus ring (blue-700), labels tied via `UiField id`, errors announced with `role="alert"`.
