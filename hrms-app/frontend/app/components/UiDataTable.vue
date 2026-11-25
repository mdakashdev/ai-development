<script setup lang="ts">
// SRS §6.1: search, filter, sort, pagination, clear empty/error states. Styled as the Break Time table in example-design.png.
// Client-side for now; move to server-side by emitting query/sort/page to the API.
type Row = Record<string, any>;
const props = withDefaults(defineProps<{
  columns: TableColumn[]; rows?: Row[]; loading?: boolean; error?: string | null;
  searchable?: boolean; pageSize?: number; emptyTitle?: string; emptyText?: string; bare?: boolean;
}>(), { rows: () => [], searchable: true, pageSize: 10, emptyTitle: 'No data available' });
defineEmits<{ retry: [] }>();

const query = ref('');
const sortKey = ref<string>();
const sortDir = ref<1 | -1>(1);
const page = ref(1);

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase();
  let r = q ? props.rows.filter(x => Object.values(x).some(v => String(v ?? '').toLowerCase().includes(q))) : [...props.rows];
  const k = sortKey.value;
  if (k) r = r.sort((a, b) => (a[k] > b[k] ? 1 : a[k] < b[k] ? -1 : 0) * sortDir.value);
  return r;
});
const pages = computed(() => Math.max(1, Math.ceil(filtered.value.length / props.pageSize)));
const visible = computed(() => filtered.value.slice((page.value - 1) * props.pageSize, page.value * props.pageSize));
watch([query, () => props.rows], () => (page.value = 1));
const sortBy = (c: TableColumn) => {
  if (!c.sortable) return;
  if (sortKey.value === c.key) sortDir.value = sortDir.value === 1 ? -1 : 1;
  else { sortKey.value = c.key; sortDir.value = 1; }
};
</script>

<template>
  <div>
    <div v-if="searchable" class="mb-4 flex items-center gap-2.5 rounded-md border border-slate-200 px-3 py-2 text-slate-400 focus-within:border-slate-400 sm:max-w-xs">
      <AppIcon name="search" class="h-[18px] w-[18px]" />
      <input v-model="query" type="search" placeholder="Search..." aria-label="Search table" class="w-full bg-transparent text-[15px] text-slate-800 outline-none placeholder:text-slate-400" />
    </div>

    <div class="overflow-x-auto" :class="!bare && 'rounded-xl border border-slate-200'">
      <table class="w-full min-w-[560px] text-left">
        <thead class="bg-slate-50 text-[13px] text-slate-600">
          <tr class="border-b border-slate-200">
            <th v-for="c in columns" :key="c.key" scope="col" class="whitespace-nowrap px-6 py-4 font-medium" :class="c.class" :aria-sort="sortKey === c.key ? (sortDir === 1 ? 'ascending' : 'descending') : undefined">
              <button v-if="c.sortable" type="button" class="inline-flex items-center gap-1 hover:text-slate-900" @click="sortBy(c)">{{ c.label }} <AppIcon name="sort" class="h-3.5 w-3.5" /></button>
              <template v-else>{{ c.label }}</template>
            </th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-200 text-[15px] text-slate-700">
          <template v-if="loading">
            <tr v-for="n in 4" :key="n"><td v-for="c in columns" :key="c.key" class="px-6 py-4"><div class="h-4 animate-pulse rounded bg-slate-100" /></td></tr>
          </template>
          <tr v-else-if="error">
            <td :colspan="columns.length" class="px-6 py-12 text-center">
              <p class="font-medium text-red-600">Couldn't load data</p>
              <p class="mt-1 text-sm text-slate-500">{{ error }}</p>
              <UiButton variant="outline" class="mt-3" @click="$emit('retry')">Try again</UiButton>
            </td>
          </tr>
          <tr v-else-if="!visible.length">
            <td :colspan="columns.length" class="px-6 py-10 text-center text-slate-500">
              {{ query ? 'No matching results' : emptyTitle }}
              <p v-if="emptyText && !query" class="mt-1 text-sm text-slate-400">{{ emptyText }}</p>
            </td>
          </tr>
          <template v-else>
            <tr v-for="(row, i) in visible" :key="i" class="hover:bg-slate-50/60" :class="row._highlight && 'bg-red-50/50'">
              <td v-for="c in columns" :key="c.key" class="px-6 py-4" :class="c.class"><slot :name="`cell-${c.key}`" :row="row" :value="row[c.key]">{{ row[c.key] ?? '—' }}</slot></td>
            </tr>
          </template>
        </tbody>
      </table>
    </div>

    <div v-if="filtered.length > pageSize" class="mt-4 flex items-center justify-between text-sm text-slate-500">
      <span>{{ filtered.length }} records</span>
      <div class="flex items-center gap-2">
        <UiButton variant="ghost" :disabled="page <= 1" @click="page--">Previous</UiButton>
        <span>Page {{ page }} of {{ pages }}</span>
        <UiButton variant="ghost" :disabled="page >= pages" @click="page++">Next</UiButton>
      </div>
    </div>
  </div>
</template>
