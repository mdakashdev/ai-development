<script setup lang="ts">
/**
 * Application sidebar.
 *
 * - lg+: sticky full-height column, collapsible to an icon rail.
 * - <lg: off-canvas drawer controlled by `useSidebar().mobileOpen`.
 *
 * Slots (all empty for now, filled by future sprints):
 * - `header`  : content under the brand row (e.g. menu search).
 * - default   : navigation, rendered inside <nav>.
 * - `footer`  : bottom area (e.g. settings / user profile), shown above a divider.
 */
const { collapsed, mobileOpen, toggleCollapsed, closeMobile } = useSidebar()
const slots = useSlots()
</script>

<template>
  <aside
    id="app-sidebar"
    aria-label="Sidebar"
    class="fixed inset-y-0 left-0 z-50 flex w-sidebar max-w-[85vw] flex-col border-r border-line bg-canvas transition-[transform,width] duration-300 ease-in-out lg:sticky lg:top-0 lg:z-auto lg:h-dvh lg:max-w-none lg:translate-x-0"
    :class="[
      mobileOpen ? 'translate-x-0 shadow-xl lg:shadow-none' : '-translate-x-full',
      collapsed ? 'lg:w-sidebar-collapsed' : 'lg:w-sidebar',
    ]"
  >
    <!-- Brand row -->
    <div
      class="flex shrink-0 items-center justify-between gap-3 px-5 pt-7 pb-4"
      :class="{ 'lg:flex-col lg:px-0': collapsed }"
    >
      <AppBrand :compact="collapsed" />

      <!-- Desktop: collapse / expand -->
      <div class="hidden lg:block">
        <BaseIconButton
          :label="collapsed ? 'Expand sidebar' : 'Collapse sidebar'"
          aria-controls="app-sidebar"
          :aria-expanded="!collapsed"
          @click="toggleCollapsed"
        >
          <svg
            class="size-4 transition-transform duration-300"
            :class="{ 'rotate-180': collapsed }"
            viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
          </svg>
        </BaseIconButton>
      </div>

      <!-- Mobile / tablet: close drawer -->
      <div class="lg:hidden">
        <BaseIconButton label="Close navigation" @click="closeMobile">
          <svg class="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
          </svg>
        </BaseIconButton>
      </div>
    </div>

    <div v-if="slots.header" class="shrink-0 px-4 pb-2">
      <slot name="header" :collapsed="collapsed" />
    </div>

    <nav aria-label="Main" class="min-h-0 flex-1 overflow-y-auto px-4 py-2">
      <slot :collapsed="collapsed" />
    </nav>

    <div v-if="slots.footer" class="shrink-0 px-4 pb-4">
      <div class="border-t border-line pt-3">
        <slot name="footer" :collapsed="collapsed" />
      </div>
    </div>
  </aside>
</template>
