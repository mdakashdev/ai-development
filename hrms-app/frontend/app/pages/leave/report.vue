<script setup lang="ts">
// Leave Report — SRS §4.6 (FR-LVP): leave taken + balance report.
const columns: TableColumn[] = [
  { key: 'employee', label: 'Employee', sortable: true }, { key: 'type', label: 'Leave Type' }, { key: 'entitlement', label: 'Entitlement' },
  { key: 'used', label: 'Used' }, { key: 'pending', label: 'Pending' }, { key: 'remaining', label: 'Remaining' },
];
</script>

<template>
  <ResourcePage title="Leave Report" subtitle="Leave taken and balances." full :columns="columns" empty-title="No data for this selection">
    <template #actions>
      <UiButton variant="outline"><AppIcon name="download" class="h-4 w-4" />CSV</UiButton>
      <UiButton variant="outline"><AppIcon name="download" class="h-4 w-4" />Excel / PDF</UiButton>
    </template>
    <template #filters>
      <div><label class="label">From</label><input type="date" class="input" /></div>
      <div><label class="label">To</label><input type="date" class="input" /></div>
      <div><label class="label">Employee</label><select class="input w-44"><option>All</option></select></div>
      <div><label class="label">Leave type</label><select class="input w-44"><option>All</option></select></div>
      <div><label class="label">Department</label><select class="input w-44"><option>All</option></select></div>
    </template>
  </ResourcePage>
</template>
