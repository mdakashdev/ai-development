<script setup lang="ts">
// Leave Approve — SRS §4.5 (FR-LVA). MVP: HR/Super Admin basic approve/reject.
const tab = ref('pending');
const columns: TableColumn[] = [
  { key: 'employee', label: 'Employee', sortable: true }, { key: 'type', label: 'Type' }, { key: 'dates', label: 'Dates' },
  { key: 'days', label: 'Days' }, { key: 'reason', label: 'Reason' }, { key: 'status', label: 'Status' }, { key: 'actions', label: '' },
];
</script>

<template>
  <ResourcePage title="Leave Approve" subtitle="Leave and WFH requests assigned to you." full :columns="columns" empty-title="Nothing awaiting approval">
    <template #actions>
      <UiButton variant="outline">Approve selected</UiButton><UiButton variant="ghost">Reject selected</UiButton>
    </template>
    <template #filters>
      <UiTabs v-model="tab" class="!mb-0 w-full" :tabs="[{ key: 'pending', label: 'Pending' }, { key: 'history', label: 'My decisions' }]" />
    </template>
    <template #cell-status="{ value }"><StatusBadge v-if="value" :status="value" /></template>
    <template #cell-actions><div class="flex gap-1"><UiButton variant="outline">Approve</UiButton><UiButton variant="ghost">Reject</UiButton></div></template>
  </ResourcePage>
</template>
