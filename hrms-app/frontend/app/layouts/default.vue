<script setup lang="ts">
const collapsed = useCookie<boolean>('sidebar-collapsed', { default: () => false });
const mobileOpen = ref(false);
const route = useRoute();
watch(() => route.fullPath, () => (mobileOpen.value = false));
</script>

<template>
  <div class="flex h-screen overflow-hidden bg-white">
    <AppSidebar v-model:collapsed="collapsed" v-model:mobile-open="mobileOpen" />
    <div v-if="mobileOpen" class="fixed inset-0 z-30 bg-slate-900/40 lg:hidden" @click="mobileOpen = false" />
    <main class="relative min-w-0 flex-1 overflow-y-auto px-4 pb-10 sm:px-6" :class="route.path === '/' ? 'pt-6 lg:pt-[54px]' : 'pt-5'">
      <button class="mb-3 rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden" aria-label="Open menu" @click="mobileOpen = true"><AppIcon name="menu" class="h-5 w-5" /></button>
      <div class="absolute right-4 top-4 z-20 sm:right-6"><AppNotifications /></div>
      <div v-if="route.path !== '/'" class="mb-5 min-h-6"><AppBreadcrumb /></div>
      <slot />
    </main>
  </div>
</template>
