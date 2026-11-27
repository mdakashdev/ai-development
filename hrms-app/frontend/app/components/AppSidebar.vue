<script setup lang="ts">
const props = defineProps<{ collapsed: boolean; mobileOpen: boolean }>();
const emit = defineEmits<{ 'update:collapsed': [boolean]; 'update:mobileOpen': [boolean] }>();

const route = useRoute();
const query = ref('');
const open = reactive<Record<string, boolean>>({});
const rail = computed(() => props.collapsed && !props.mobileOpen); // mobile drawer is always full width

const isActive = (to?: string) => !!to && (to === '/' ? route.path === '/' : route.path === to || route.path.startsWith(to + '/'));
const groupActive = (item: NavItem) => item.children?.some(c => isActive(c.to)) ?? false;
const isOpen = (item: NavItem) => open[item.label] ?? groupActive(item);
const toggle = (item: NavItem) => {
  if (rail.value) emit('update:collapsed', false);
  open[item.label] = !isOpen(item);
};

const visibleNav = useVisibleNav();
const sections = computed(() => {
  const q = query.value.trim().toLowerCase();
  if (!q) return visibleNav.value;
  return visibleNav.value
    .map(s => ({ ...s, items: s.items.filter(i => i.label.toLowerCase().includes(q) || i.children?.some(c => c.label.toLowerCase().includes(q))) }))
    .filter(s => s.items.length);
});

const { user, can } = useCurrentUser();
const visibleFooter = computed(() => footerItems.filter(f => can(f.roles)));
const logout = () => navigateTo('/login'); // TODO: call auth logout (FR-AUTH-03)
</script>

<template>
  <aside
    class="fixed inset-y-0 left-0 z-40 flex flex-col border-r border-slate-200 bg-white transition-all duration-200 lg:static"
    :class="[mobileOpen ? 'translate-x-0 shadow-xl' : '-translate-x-full lg:translate-x-0', rail ? 'w-[var(--sidebar-w-collapsed)]' : 'w-[var(--sidebar-w)] max-w-[85vw]']"
  >
    <!-- Brand + collapse -->
    <div class="flex items-center px-4 pb-4 pt-6" :class="rail ? 'flex-col gap-3' : 'justify-between'">
      <NuxtLink to="/" class="flex items-center gap-2">
        <span class="grid h-9 w-9 place-items-center rounded-lg bg-slate-100 text-xl font-bold text-slate-800 shadow-md">H</span>
        <span v-if="!rail" class="text-[22px] font-bold text-slate-800">HRMS</span>
      </NuxtLink>
      <button
        type="button"
        class="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
        :aria-label="mobileOpen ? 'Close menu' : collapsed ? 'Expand sidebar' : 'Collapse sidebar'"
        @click="mobileOpen ? emit('update:mobileOpen', false) : emit('update:collapsed', !collapsed)"
      >
        <AppIcon :name="rail ? 'chevron-right' : 'chevron-left'" class="h-4 w-4" />
      </button>
    </div>

    <!-- Search -->
    <div v-if="!rail" class="px-[18px] pb-3">
      <label class="flex items-center gap-2.5 rounded-md border border-slate-200 px-3 py-2 text-slate-400 focus-within:border-slate-400">
        <AppIcon name="search" class="h-[18px] w-[18px]" />
        <input v-model="query" type="text" placeholder="Search menu..." class="w-full bg-transparent text-[15px] text-slate-800 outline-none placeholder:text-slate-400" />
      </label>
    </div>

    <!-- Navigation -->
    <nav class="flex-1 overflow-y-auto px-3.5 pb-4" aria-label="Main">
      <div v-for="(section, si) in sections" :key="si" :class="si > 0 && 'mt-4'">
        <div v-if="section.title && !rail" class="px-3 pb-1 pt-1 text-xs font-medium uppercase tracking-wide text-slate-500">{{ section.title }}</div>
        <hr v-else-if="section.title" class="mx-2 my-3 border-slate-200" />

        <template v-for="item in section.items" :key="item.label">
          <NuxtLink
            v-if="!item.children" :to="item.to!" class="nav-item"
            :class="[isActive(item.to) && 'nav-item-active', rail && 'justify-center px-0']"
            :title="rail ? item.label : undefined" @click="emit('update:mobileOpen', false)"
          >
            <AppIcon :name="item.icon" class="h-[22px] w-[22px] shrink-0 text-slate-600" />
            <span v-if="!rail">{{ item.label }}</span>
          </NuxtLink>

          <div v-else>
            <button type="button" class="nav-item text-left" :class="rail && 'justify-center px-0'" :title="rail ? item.label : undefined" :aria-expanded="isOpen(item)" @click="toggle(item)">
              <AppIcon :name="item.icon" class="h-[22px] w-[22px] shrink-0 text-slate-600" />
              <template v-if="!rail">
                <span class="flex-1">{{ item.label }}</span>
                <AppIcon :name="isOpen(item) ? 'chevron-up' : 'chevron-down'" class="h-5 w-5 text-slate-600" />
              </template>
            </button>
            <ul v-if="isOpen(item) && !rail" class="ml-8 mt-1 space-y-0">
              <li v-for="c in item.children" :key="c.to">
                <NuxtLink :to="c.to" class="nav-child" :class="isActive(c.to) && 'nav-child-active'" @click="emit('update:mobileOpen', false)">{{ c.label }}</NuxtLink>
              </li>
            </ul>
          </div>
        </template>
      </div>
      <p v-if="!sections.length && !rail" class="px-3 py-4 text-sm text-slate-400">No matching menu.</p>
    </nav>

    <!-- Footer: footer items (e.g. Settings) + user -->
    <div>
      <NuxtLink
        v-for="f in visibleFooter" :key="f.to" :to="f.to!" class="nav-item mx-auto mb-3 !w-[calc(100%-28px)]"
        :class="[isActive(f.to) && 'nav-item-active', rail && 'justify-center px-0']" :title="rail ? f.label : undefined"
      >
        <AppIcon :name="f.icon" class="h-[22px] w-[22px] shrink-0 text-slate-600" />
        <span v-if="!rail">{{ f.label }}</span>
      </NuxtLink>
      <div class="flex items-center gap-3 border-t border-slate-200 px-3.5 py-3" :class="rail && 'flex-col'">
        <AppIcon name="user" class="h-10 w-10 shrink-0 text-slate-800" :stroke-width="1.5" />
        <div v-if="!rail" class="min-w-0 flex-1 leading-5">
          <div class="truncate text-sm font-semibold text-slate-800">{{ user.name }}</div>
          <div class="truncate text-sm text-slate-600">{{ user.email }}</div>
        </div>
        <button type="button" class="p-1 text-slate-700 hover:text-slate-900" aria-label="Log out" @click="logout"><AppIcon name="logout" class="h-[22px] w-[22px]" /></button>
      </div>
    </div>
  </aside>
</template>
