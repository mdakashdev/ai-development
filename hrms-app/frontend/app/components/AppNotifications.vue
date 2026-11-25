<script setup lang="ts">
// Notifications entry point (SRS §6.4). Not shown in the references; kept minimal and unobtrusive.
</script>

<template>
  <UiDropdown>
    <template #trigger="{ toggle }">
      <button class="rounded-full p-2 text-slate-500 hover:bg-slate-100" aria-label="Notifications" @click="toggle"><AppIcon name="bell" class="h-5 w-5" /></button>
    </template>
    <template #default="{ close }">
      <div class="px-3 py-2 text-sm font-semibold">Notifications</div>
      <div class="px-3 py-8 text-center text-sm text-slate-500"><AppIcon name="bell" class="mx-auto h-6 w-6 text-slate-300" /><p class="mt-2">You're all caught up.</p></div>
      <NuxtLink to="/notifications" class="block rounded-lg px-3 py-2 text-center text-sm font-medium text-blue-600 hover:bg-slate-50" @click="close">View all</NuxtLink>
    </template>
  </UiDropdown>
</template>
