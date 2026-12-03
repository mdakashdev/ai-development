<script setup lang="ts">
/**
 * Default application shell: Sidebar + (mobile/tablet) Topbar + Main content.
 * Page content is rendered through the default slot.
 */
const { mobileOpen, closeMobile } = useSidebar()

if (import.meta.client) {
  const onKeydown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') closeMobile()
  }
  const desktop = window.matchMedia('(min-width: 64rem)')
  const onBreakpoint = (e: MediaQueryListEvent) => {
    if (e.matches) closeMobile()
  }

  onMounted(() => {
    window.addEventListener('keydown', onKeydown)
    desktop.addEventListener('change', onBreakpoint)
  })
  onBeforeUnmount(() => {
    window.removeEventListener('keydown', onKeydown)
    desktop.removeEventListener('change', onBreakpoint)
    document.body.style.overflow = ''
  })

  // Lock page scroll while the drawer is open.
  watch(mobileOpen, (open) => {
    document.body.style.overflow = open ? 'hidden' : ''
  })
}
</script>

<template>
  <div class="flex min-h-dvh bg-canvas">
    <AppSidebar />

    <!-- Drawer backdrop (below lg) -->
    <Transition
      enter-active-class="transition-opacity duration-300"
      enter-from-class="opacity-0"
      leave-active-class="transition-opacity duration-300"
      leave-to-class="opacity-0"
    >
      <div
        v-if="mobileOpen"
        aria-hidden="true"
        class="fixed inset-0 z-40 bg-slate-500/50 backdrop-blur-sm lg:hidden"
        @click="closeMobile"
      />
    </Transition>

    <div class="flex min-w-0 flex-1 flex-col">
      <AppTopbar />

      <main id="main-content" class="flex-1 px-4 py-6 sm:px-6 lg:py-10">
        <slot />
      </main>
    </div>
  </div>
</template>
