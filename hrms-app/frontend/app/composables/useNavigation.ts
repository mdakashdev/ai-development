export interface NavChild { label: string; to: string; roles?: Role[]; full?: boolean }
export interface NavItem { label: string; icon: string; to?: string; roles?: Role[]; full?: boolean; children?: NavChild[] }
export interface NavSection { title?: string; items: NavItem[] }

const approvers: Role[] = ['approver', 'hr', 'admin'];
const staff: Role[] = ['hr', 'admin'];

/**
 * Sidebar structure. Modules come from the SRS (§2.2 navigation, §4.2 reconciliation approval, §4.7 admin);
 * section headings follow the design references. `roles` omitted = everyone (SRS §2.4).
 * `full: true` = Full Version feature. Single source of truth for sidebar, breadcrumb and route guard.
 */
export const navSections: NavSection[] = [
  { items: [{ label: 'Dashboard', icon: 'dashboard', to: '/' }] },
  {
    title: 'Employee Management',
    items: [
      { label: 'Employees', icon: 'users', to: '/admin/employees', roles: staff },
      { label: 'Departments', icon: 'building', to: '/admin/departments', roles: staff, full: true },
    ],
  },
  {
    title: 'Workforce Management',
    items: [
      { label: 'Attendance', icon: 'attendance', children: [
        { label: "Today's Attendance", to: '/attendance/today' },
        { label: 'All Attendances', to: '/attendance/all' },
        { label: 'Reconciliations', to: '/attendance/reconciliations', full: true },
        { label: 'Reconciliation Approval', to: '/attendance/reconciliation-approval', full: true, roles: approvers },
        { label: 'Attendance Report', to: '/attendance/report', full: true, roles: approvers },
      ] },
      { label: 'Leave Management', icon: 'leave', children: [
        { label: 'Leave Request', to: '/leave/request' },
        { label: 'Leave Approve', to: '/leave/approve', full: true, roles: approvers },
        { label: 'Leave Report', to: '/leave/report', full: true, roles: approvers },
      ] },
    ],
  },
  {
    title: 'System Configuration',
    items: [
      { label: 'Leave Types', icon: 'tag', to: '/admin/leave-types', roles: staff },
      { label: 'Holidays', icon: 'flag', to: '/admin/holidays', roles: staff },
      { label: 'Workflows', icon: 'workflow', to: '/admin/workflows', roles: ['admin'], full: true },
      { label: 'Devices', icon: 'device', to: '/admin/devices', roles: staff, full: true },
      { label: 'Audit Log', icon: 'shield', to: '/admin/audit-log', roles: ['admin'], full: true },
    ],
  },
];

/** Every routable nav entry, flattened (breadcrumb + route guard). */
export const flatNav = navSections.flatMap(s => s.items.flatMap(i =>
  i.children
    ? i.children.map(c => ({ label: c.label, group: i.label, to: c.to, roles: c.roles ?? i.roles, full: c.full }))
    : [{ label: i.label, group: undefined as string | undefined, to: i.to!, roles: i.roles, full: i.full }],
));

/** Navigation filtered by the signed-in user's role (FR-AUTH-02). */
export const useVisibleNav = () => {
  const { user, can } = useCurrentUser();
  return computed<NavSection[]>(() => {
    void user.value.role;
    return navSections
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
