<script setup lang="ts">
// Single login for all roles — SRS FR-AUTH-01. Menus are role-filtered after login (FR-AUTH-02).
definePageMeta({ layout: 'blank' });
const error = ref('');
const loading = ref(false);
const submit = async () => { /* TODO: POST /auth/login; show lockout/throttle errors (FR-AUTH-05); then navigateTo('/') */ };
</script>

<template>
  <div class="w-full max-w-sm p-4">
    <div class="mb-6 flex items-center justify-center gap-2.5"><span class="grid h-10 w-10 place-items-center rounded-lg bg-slate-100 font-bold text-slate-800 shadow-md">H</span><span class="text-2xl font-bold tracking-tight">HRMS</span></div>
    <UiCard class="p-6">
      <h1 class="text-xl font-semibold">Sign in</h1>
      <p class="mt-1 text-sm text-slate-500">Use your email or employee ID.</p>
      <form class="mt-5 space-y-4" @submit.prevent="submit">
        <div><label class="label" for="id">Email or employee ID</label><input id="id" class="input" autocomplete="username" required /></div>
        <div><label class="label" for="pw">Password</label><input id="pw" type="password" class="input" autocomplete="current-password" required /></div>
        <p v-if="error" role="alert" class="text-sm text-red-600">{{ error }}</p>
        <UiButton type="submit" class="w-full" :disabled="loading">Sign in</UiButton>
      </form>
    </UiCard>
  </div>
</template>
