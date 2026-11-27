export interface NavChild { label: string; to: string; roles?: Role[] }
export interface NavItem { label: string; icon: string; to?: string; roles?: Role[]; children?: NavChild[] }
export interface NavSection { title?: string; dev?: boolean; items: NavItem[] }

/**
 * Sidebar structure — the single source of truth for sidebar, breadcrumb and route guard.
 *
 * Sprint rule: an entry is added HERE in the sprint that builds its page, never earlier.
 * The full SRS navigation map (what to add, when, and for which roles) lives in docs/backlog.md.
 * `roles` omitted = visible to everyone (SRS §2.4). Section titles/styles follow the design references.
 */
export const navSections: NavSection[] = [
  { items: [{ label: 'Dashboard', icon: 'dashboard', to: '/' }] },
  // Dev-only reference page for the design system. Hidden in production builds.
  { title: 'Developer', dev: true, items: [{ label: 'Design System', icon: 'clipboard', to: '/design-system' }] },
];

/**
 * Pinned above the user row (design: "Settings"). Empty until the sprint that builds its page adds it.
 * e.g. { label: 'Settings', icon: 'settings', to: '/settings' }
 */
export const footerItems: NavItem[] = [];

/** Every routable nav entry, flattened (breadcrumb + route guard). */
const flatten = (items: NavItem[], dev?: boolean) => items.flatMap(i =>
  i.children
    ? i.children.map(c => ({ label: c.label, group: i.label, to: c.to, roles: c.roles ?? i.roles, dev }))
    : [{ label: i.label, group: undefined as string | undefined, to: i.to!, roles: i.roles, dev }],
);
export const flatNav = [...navSections.flatMap(s => flatten(s.items, s.dev)), ...flatten(footerItems)];

/** Navigation filtered by the signed-in user's role (FR-AUTH-02) and the dev flag. */
export const useVisibleNav = () => {
  const { user, can } = useCurrentUser();
  const { public: { devTools } } = useRuntimeConfig();
  return computed<NavSection[]>(() => {
    void user.value.role;
    return navSections
      .filter(s => !s.dev || devTools)
      .map(s => ({
        ...s,
        items: s.items
          .filter(i => can(i.roles))
          .map(i => (i.children ? { ...i, children: i.children.filter(c => can(c.roles)) } : i))
          .filter(i => !i.children || i.children.length),
      }))
      .filter(s => s.items.length);
  });
};
