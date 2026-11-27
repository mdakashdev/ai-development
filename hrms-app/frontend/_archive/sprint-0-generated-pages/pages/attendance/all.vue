<script setup lang="ts">
// All Attendances — SRS §3.4 (FR-ALL). HR/Super Admin may pick any employee (FR-ALL-04).
const { can } = useCurrentUser();
const route = useRoute();
const status = ref((route.query.status as string) || 'all');
const columns: TableColumn[] = [
  { key: 'date', label: 'Date', sortable: true }, { key: 'start', label: 'Start Time' }, { key: 'end', label: 'End Time' },
  { key: 'duration', label: 'Duration' }, { key: 'remarks', label: 'Remarks' }, { key: 'status', label: 'Status' },
];
</script>

<template>
  <ResourcePage title="All Attendances" subtitle="Your attendance history." :columns="columns" empty-title="No attendance records" empty-text="Records for the selected range will appear here.">
    <template #filters>
      <div v-if="can(['hr', 'admin'])"><label class="label">Employee</label><select class="input w-52"><option>All employees</option></select></div>
      <div><label class="label">From</label><input type="date" class="input" /></div>
      <div><label class="label">To</label><input type="date" class="input" /></div>
      <div><label class="label">Status</label>
        <select v-model="status" class="input w-40"><option value="all">All</option><option value="missed">Missed</option><option value="complete">Complete</option></select>
      </div>
    </template>
    <template #cell-status="{ value }"><StatusBadge v-if="value" :status="value" /></template>
  </ResourcePage>
</template>
