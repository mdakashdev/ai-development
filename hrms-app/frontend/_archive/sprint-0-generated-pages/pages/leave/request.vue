<script setup lang="ts">
// Leave Request (+ WFH) — SRS §3.5 (FR-LVR).
const route = useRoute();
const tab = ref(route.query.tab === 'wfh' ? 'wfh' : 'leave');
const leaveTypes = ref<string[]>([]); // TODO: GET leave types (admin-configured, FR-ADM-02)
const leaveCols: TableColumn[] = [
  { key: 'type', label: 'Leave Type' }, { key: 'dates', label: 'Dates', sortable: true }, { key: 'days', label: 'Days' },
  { key: 'reason', label: 'Reason' }, { key: 'status', label: 'Status' }, { key: 'actions', label: '' },
];
const wfhCols: TableColumn[] = leaveCols.filter(c => c.key !== 'type' && c.key !== 'days');
const submit = () => { /* TODO: POST /leave-requests | /wfh-requests */ };
const cancel = (_row: Record<string, any>) => { /* TODO: PATCH /leave-requests/:id/cancel (only while Pending, FR-LVR-05) */ };
</script>

<template>
  <div>
    <PageHeader title="Leave Request" subtitle="Request leave or work from home and track their status." />
    <UiTabs v-model="tab" :tabs="[{ key: 'leave', label: 'Leave' }, { key: 'wfh', label: 'Work From Home' }]" />

    <UiCard class="mb-6 p-5">
      <form class="grid gap-4 md:grid-cols-2 lg:grid-cols-4" @submit.prevent="submit">
        <div v-if="tab === 'leave'"><label class="label" for="type">Leave type</label>
          <select id="type" class="input" required><option value="" disabled selected>Select type</option><option v-for="t in leaveTypes" :key="t">{{ t }}</option></select>
        </div>
        <div><label class="label" for="from">Start date</label><input id="from" type="date" class="input" required /></div>
        <div><label class="label" for="to">End date</label><input id="to" type="date" class="input" required /></div>
        <label v-if="tab === 'leave'" class="flex items-center gap-2 self-end pb-2.5 text-sm"><input type="checkbox" class="h-4 w-4 rounded border-slate-300" /> Half day</label>
        <div class="md:col-span-2" :class="tab === 'wfh' && 'lg:col-span-2'"><label class="label" for="reason">Reason</label><textarea id="reason" rows="2" class="input" required /></div>
        <div v-if="tab === 'leave'" class="md:col-span-2"><label class="label" for="file">Attachment (optional)</label><input id="file" type="file" class="input" /></div>
        <div class="flex items-end justify-end md:col-span-2 lg:col-span-4"><UiButton type="submit">Submit request</UiButton></div>
      </form>
    </UiCard>

    <UiCard class="p-4 sm:p-5">
      <h2 class="mb-3 font-semibold">My {{ tab === 'leave' ? 'leave' : 'WFH' }} requests</h2>
      <UiDataTable :columns="tab === 'leave' ? leaveCols : wfhCols" :rows="[]" empty-title="No requests yet" empty-text="Submitted requests and their status will appear here.">
        <template #cell-status="{ value }"><StatusBadge v-if="value" :status="value" /></template>
        <template #cell-actions="{ row }"><UiButton v-if="row.status === 'PENDING'" variant="ghost" @click="cancel(row)">Cancel</UiButton></template>
      </UiDataTable>
    </UiCard>
  </div>
</template>
