<script setup lang="ts">
// Living reference for the design system (dev only). Sample data is local — never wire an API here.
// Every pattern a sprint needs must exist on this page first; see docs/design-system.md.
const { user, setRole } = useCurrentUser();
const roles = Object.entries(roleLabels) as [Role, string][];

const tab = ref('one');
const form = reactive({ name: '', type: '', reason: '', half: false });
const submitted = ref(false);
const errors = computed(() => (submitted.value ? {
  name: form.name ? '' : 'Name is required.',
  type: form.type ? '' : 'Select a type.',
  reason: form.reason.length >= 10 ? '' : 'Reason must be at least 10 characters.',
} : { name: '', type: '', reason: '' }));

const columns: TableColumn[] = [
  { key: 'date', label: 'Date', sortable: true }, { key: 'start', label: 'Start Time' }, { key: 'end', label: 'End Time' },
  { key: 'duration', label: 'Duration' }, { key: 'status', label: 'Status' },
];
const rows = Array.from({ length: 12 }, (_, i) => ({
  date: `2026-11-${String(i + 1).padStart(2, '0')}`, start: '09:06 AM', end: '05:02 PM', duration: '7h 56m',
  status: ['COMPLETE', 'MISSED', 'OPEN'][i % 3],
}));
const swatches = [
  ['Text / heading', 'bg-slate-800'], ['Text / body', 'bg-slate-600'], ['Text / muted', 'bg-slate-500'], ['Border', 'bg-slate-200'],
  ['Surface / subtle', 'bg-slate-50'], ['Primary action', 'bg-slate-700'], ['Outline action', 'bg-blue-500'], ['Soft action', 'bg-emerald-100'],
  ['Error', 'bg-red-500'], ['Icon red', 'bg-red-100'], ['Icon amber', 'bg-amber-100'], ['Icon violet', 'bg-violet-100'], ['Icon sky', 'bg-sky-100'],
];
const section = 'mb-10';
const h2 = 'mb-4 text-xl font-semibold text-slate-800';
</script>

<template>
  <div>
    <PageHeader title="Design System" subtitle="Reference for every shared pattern. Dev only." />

    <section :class="section">
      <h2 :class="h2">Developer tools</h2>
      <UiField label="View navigation as role" id="role" hint="Previews role-based menus until real auth exists (Sprint 1).">
        <UiSelect id="role" :model-value="user.role" :options="roles.map(([value, label]) => ({ value, label }))" class="max-w-xs" @update:model-value="setRole($event as Role)" />
      </UiField>
    </section>

    <section :class="section">
      <h2 :class="h2">Colour</h2>
      <div class="grid grid-cols-2 gap-4 sm:grid-cols-4 xl:grid-cols-7">
        <div v-for="[n, c] in swatches" :key="n"><div class="h-12 rounded-lg border border-slate-200" :class="c" /><div class="mt-1 text-xs text-slate-600">{{ n }}</div></div>
      </div>
    </section>

    <section :class="section">
      <h2 :class="h2">Typography (Inter)</h2>
      <UiCard class="space-y-2 p-6">
        <div class="text-3xl font-bold leading-9">Page title — 30 / bold</div>
        <div class="text-xl font-semibold">Card title — 20 / semibold</div>
        <div class="text-base font-semibold">Nav item, label — 16 / semibold</div>
        <div class="text-base text-slate-600">Body — 16 / regular</div>
        <div class="text-[15px] text-slate-600">Table cell, input — 15</div>
        <div class="text-[13px] font-medium text-slate-600">Table header — 13 / medium</div>
        <div class="text-xs font-medium uppercase tracking-wide text-slate-500">Section label — 12 / uppercase</div>
      </UiCard>
    </section>

    <section :class="section">
      <h2 :class="h2">Buttons</h2>
      <div class="flex flex-wrap items-center gap-3">
        <UiButton>Primary</UiButton><UiButton variant="outline">Outline</UiButton><UiButton variant="soft">Soft</UiButton><UiButton variant="ghost">Ghost</UiButton><UiButton disabled>Disabled</UiButton>
      </div>
    </section>

    <section :class="section">
      <h2 :class="h2">Stat cards</h2>
      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        <StatCard label="Missed Attendance" :value="0" icon="alert" tone="red" />
        <StatCard label="Pending Leave Requests" :value="3" icon="warning" tone="amber" to="/design-system" />
        <StatCard label="Pending WFH Requests" :value="0" icon="home" tone="orange" />
        <StatCard label="Holidays" :value="2" icon="leave" tone="violet" state="loading" />
        <StatCard label="Avg. Break Time" value="0 min" icon="clock" tone="green" state="error" />
      </div>
    </section>

    <section :class="section">
      <h2 :class="h2">Forms</h2>
      <UiCard class="max-w-2xl p-6">
        <form class="space-y-5" novalidate @submit.prevent="submitted = true">
          <UiField label="Name" id="f-name" required :error="errors.name" hint="Shown as hint when there is no error."><UiInput id="f-name" v-model="form.name" placeholder="Full name" :invalid="!!errors.name" /></UiField>
          <UiField label="Type" id="f-type" required :error="errors.type"><UiSelect id="f-type" v-model="form.type" placeholder="Select type" :options="[{ value: 'a', label: 'Option A' }, { value: 'b', label: 'Option B' }]" :invalid="!!errors.type" /></UiField>
          <UiField label="Reason" id="f-reason" required :error="errors.reason"><UiTextarea id="f-reason" v-model="form.reason" placeholder="Remarks (optional)" :invalid="!!errors.reason" /></UiField>
          <UiField label="Disabled" id="f-dis"><UiInput id="f-dis" model-value="Read only value" disabled /></UiField>
          <UiCheckbox v-model="form.half" label="Checkbox option" />
          <div class="flex justify-end gap-3"><UiButton variant="ghost" @click="submitted = false">Reset</UiButton><UiButton type="submit">Submit</UiButton></div>
        </form>
      </UiCard>
      <p class="mt-2 text-sm text-slate-500">Press Submit empty to see error states. Validation styling is derived (red-500 border, red-600 message) — it is not in the reference designs.</p>
    </section>

    <section :class="section">
      <h2 :class="h2">List page (filters + table + pagination)</h2>
      <ResourcePage title="Attendance" subtitle="Sample list page" :columns="columns" :rows="rows" action-label="Add">
        <template #filters>
          <UiField label="From" id="l-from"><UiInput id="l-from" type="date" /></UiField>
          <UiField label="Status" id="l-status"><UiSelect id="l-status" :options="[{ value: 'all', label: 'All' }]" model-value="all" /></UiField>
        </template>
        <template #cell-status="{ value }"><StatusBadge :status="value" /></template>
      </ResourcePage>
      <div class="mt-6 grid gap-6 lg:grid-cols-3">
        <UiCard class="p-5"><p class="mb-3 text-sm font-medium">Empty</p><UiDataTable :columns="columns.slice(0, 3)" :rows="[]" :searchable="false" /></UiCard>
        <UiCard class="p-5"><p class="mb-3 text-sm font-medium">Loading</p><UiDataTable :columns="columns.slice(0, 3)" loading :searchable="false" /></UiCard>
        <UiCard class="p-5"><p class="mb-3 text-sm font-medium">Error</p><UiDataTable :columns="columns.slice(0, 3)" error="Server unavailable." :searchable="false" /></UiCard>
      </div>
    </section>

    <section :class="section">
      <h2 :class="h2">Status badges, tabs, notice, dashboard card</h2>
      <div class="mb-5 flex flex-wrap gap-2"><StatusBadge v-for="s in ['PENDING', 'APPROVED', 'REJECTED', 'CANCELLED', 'COMPLETE', 'OPEN', 'MISSED']" :key="s" :status="s" /></div>
      <UiTabs v-model="tab" :tabs="[{ key: 'one', label: 'First' }, { key: 'two', label: 'Second' }]" />
      <UiNotice>Notice — neutral information banner.</UiNotice>
      <div class="grid gap-6 lg:grid-cols-3"><DashCard title="Dashboard card"><p class="text-base text-slate-500">No data available</p></DashCard></div>
    </section>

    <section :class="section">
      <h2 :class="h2">Sidebar navigation (static preview)</h2>
      <UiCard class="w-[316px] px-3.5 py-4">
        <div class="nav-item nav-item-active"><AppIcon name="dashboard" class="h-[22px] w-[22px] text-slate-600" />Dashboard</div>
        <div class="mt-4 px-3 pb-1 text-xs font-medium uppercase tracking-wide text-slate-500">Section label</div>
        <div class="nav-item"><AppIcon name="attendance" class="h-[22px] w-[22px] text-slate-600" /><span class="flex-1">Group</span><AppIcon name="chevron-up" class="h-5 w-5 text-slate-600" /></div>
        <ul class="ml-8 mt-1"><li class="nav-child nav-child-active">Active child</li><li class="nav-child">Child</li></ul>
      </UiCard>
    </section>
  </div>
</template>
