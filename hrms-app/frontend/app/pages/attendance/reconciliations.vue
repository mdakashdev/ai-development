<script setup lang="ts">
// Reconciliations — SRS §4.2 (FR-REC), Full Version.
const status = ref('all');
const columns: TableColumn[] = [
  { key: 'date', label: 'Date', sortable: true }, { key: 'newStart', label: 'Corrected Start' }, { key: 'newEnd', label: 'Corrected End' },
  { key: 'reason', label: 'Reason' }, { key: 'status', label: 'Status' },
];
</script>

<template>
  <ResourcePage title="Reconciliations" subtitle="Request a correction for missed or wrong attendance." full action-label="New Request" :columns="columns" empty-title="No reconciliation requests">
    <template #filters>
      <div><label class="label">Status</label>
        <select v-model="status" class="input w-40"><option value="all">All</option><option>Pending</option><option>Approved</option><option>Rejected</option></select>
      </div>
    </template>
    <template #cell-status="{ value }"><StatusBadge v-if="value" :status="value" /></template>
  </ResourcePage>
</template>
