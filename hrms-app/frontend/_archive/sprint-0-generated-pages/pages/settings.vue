<script setup lang="ts">
// Change password — SRS FR-AUTH-06.
const { user, setRole } = useCurrentUser();
const roles = Object.entries(roleLabels) as [Role, string][];
const { public: { devRoleSwitcher } } = useRuntimeConfig();
const submit = () => { /* TODO: POST /auth/change-password */ };
</script>

<template>
  <div class="max-w-xl">
    <PageHeader title="Settings" subtitle="Your profile and password." />
    <UiCard class="mb-4 p-5">
      <h2 class="mb-3 font-semibold">Profile</h2>
      <dl class="grid grid-cols-3 gap-y-2 text-sm"><dt class="text-slate-500">Name</dt><dd class="col-span-2">{{ user.name }}</dd><dt class="text-slate-500">Email</dt><dd class="col-span-2">{{ user.email }}</dd><dt class="text-slate-500">Role</dt><dd class="col-span-2">{{ roleLabels[user.role] }}</dd></dl>
    </UiCard>
    <UiCard v-if="devRoleSwitcher" class="mb-4 p-5">
      <h2 class="mb-1 font-semibold">Developer: view as role</h2>
      <p class="mb-3 text-sm text-slate-500">Preview role-based navigation. Hidden in production builds.</p>
      <select :value="user.role" class="input" @change="setRole(($event.target as HTMLSelectElement).value as Role)">
        <option v-for="[v, l] in roles" :key="v" :value="v">{{ l }}</option>
      </select>
    </UiCard>
    <UiCard class="p-5">
      <h2 class="mb-3 font-semibold">Change password</h2>
      <form class="space-y-4" @submit.prevent="submit">
        <div><label class="label" for="cur">Current password</label><input id="cur" type="password" class="input" autocomplete="current-password" required /></div>
        <div><label class="label" for="new">New password</label><input id="new" type="password" class="input" autocomplete="new-password" required /></div>
        <div><label class="label" for="conf">Confirm new password</label><input id="conf" type="password" class="input" autocomplete="new-password" required /></div>
        <UiButton type="submit">Update password</UiButton>
      </form>
    </UiCard>
  </div>
</template>
