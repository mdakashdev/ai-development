<script setup lang="ts">
// Dashboard shell only. Cards (FR-DASH) are built in the Dashboard sprint — see docs/backlog.md.
const { user } = useCurrentUser();
const today = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
</script>

<template>
  <PageHeader :title="`Welcome back, ${user.firstName}`" subtitle="Wishing you a day filled with joy!">
    <template #badge><span class="rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 text-base text-slate-800">{{ today }}</span></template>
  </PageHeader>
</template>
