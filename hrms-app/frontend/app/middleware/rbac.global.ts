// Client-side guard so a role can't open pages hidden from its menu. The API must enforce RBAC too (NFR-04).
export default defineNuxtRouteMiddleware((to) => {
  const { can } = useCurrentUser();
  const rule = flatNav.find(n => n.to === to.path);
  if (rule && !can(rule.roles)) return navigateTo('/');
});
