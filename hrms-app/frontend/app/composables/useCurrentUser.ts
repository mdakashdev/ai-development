/** SRS §2.3 roles. */
export type Role = 'employee' | 'approver' | 'hr' | 'admin';

export const roleLabels: Record<Role, string> = {
  employee: 'Employee',
  approver: 'Flow Approval Employee',
  hr: 'HR',
  admin: 'Super Admin',
};

/** Placeholder session. Replace with real auth (FR-AUTH) — role must come from the JWT/API. */
export const useCurrentUser = () => {
  const user = useState('current-user', () => {
    const name = 'Md Akkas Ali';
    return {
      name,
      firstName: name.split(' ')[0] ?? name,
      email: 'akkas@softzino.com',
      initials: name.split(' ').map(w => w[0]).slice(0, 2).join(''),
      role: 'employee' as Role,
    };
  });
  const setRole = (r: Role) => { user.value.role = r; };
  const can = (roles?: Role[]) => !roles || roles.includes(user.value.role);
  return { user, setRole, can };
};
