<script setup lang="ts">
// "Dashboard > Page" — as in example-design.png (group level is skipped).
const route = useRoute();
const label = computed(() => {
  const n = flatNav.find(n => n.to === route.path);
  return n?.label ?? ({ '/settings': 'Settings', '/notifications': 'Notifications' } as Record<string, string>)[route.path];
});
</script>

<template>
  <nav v-if="label && route.path !== '/'" aria-label="Breadcrumb" class="flex items-center gap-1.5 text-[15px] text-slate-600">
    <NuxtLink to="/" class="hover:text-slate-900">Dashboard</NuxtLink>
    <span aria-hidden="true">&gt;</span>
    <span class="font-semibold text-slate-800">{{ label }}</span>
  </nav>
</template>
