<script setup lang="ts">
/**
 * Topbar — shown below lg only. The desktop reference has no topbar;
 * on smaller screens it hosts the brand and the drawer trigger.
 */
const { mobileOpen, openMobile } = useSidebar()
</script>

<template>
  <header
    class="sticky top-0 z-30 flex h-topbar items-center justify-between gap-4 border-b border-line bg-canvas/95 px-4 backdrop-blur sm:px-6 lg:hidden"
  >
    <AppBrand />

    <div class="flex items-center gap-2">
      <slot name="actions" />
      <BaseIconButton
        label="Open navigation"
        aria-controls="app-sidebar"
        :aria-expanded="mobileOpen"
        @click="openMobile"
      >
        <svg class="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5" />
        </svg>
      </BaseIconButton>
    </div>
  </header>
</template>
