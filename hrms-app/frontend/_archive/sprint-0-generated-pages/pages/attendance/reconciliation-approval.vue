<script setup lang="ts">
// Reconciliation Approval — SRS FR-REC-05: approvers see reconciliations awaiting their action.
const columns: TableColumn[] = [
  { key: 'employee', label: 'Employee', sortable: true }, { key: 'date', label: 'Date', sortable: true },
  { key: 'newStart', label: 'Corrected Start' }, { key: 'newEnd', label: 'Corrected End' },
  { key: 'reason', label: 'Reason' }, { key: 'status', label: 'Status' }, { key: 'actions', label: '' },
];
</script>

<template>
  <ResourcePage title="Reconciliation Approval" subtitle="Attendance corrections awaiting your decision." full :columns="columns" empty-title="Nothing awaiting approval">
    <template #cell-status="{ value }"><StatusBadge v-if="value" :status="value" /></template>
    <template #cell-actions><div class="flex gap-1"><UiButton variant="outline">Approve</UiButton><UiButton variant="ghost">Reject</UiButton></div></template>
  </ResourcePage>
</template>
