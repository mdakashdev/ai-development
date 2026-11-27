<script setup lang="ts">
// Attendance Report — SRS §4.3 (FR-RPT-A). HR/Super Admin: all; approvers: their team.
const columns: TableColumn[] = [
  { key: 'employee', label: 'Employee', sortable: true }, { key: 'date', label: 'Date', sortable: true },
  { key: 'firstIn', label: 'First In' }, { key: 'lastOut', label: 'Last Out' }, { key: 'total', label: 'Total' },
  { key: 'late', label: 'Late' }, { key: 'early', label: 'Early Leave' }, { key: 'absent', label: 'Absent' },
  { key: 'leave', label: 'Leave' }, { key: 'wfh', label: 'WFH' }, { key: 'source', label: 'Source' },
];
</script>

<template>
  <ResourcePage title="Attendance Report" subtitle="Filter, review and export attendance." full :columns="columns" empty-title="No data for this selection">
    <template #actions>
      <UiButton variant="outline"><AppIcon name="download" class="h-4 w-4" />CSV</UiButton>
      <UiButton variant="outline"><AppIcon name="download" class="h-4 w-4" />Excel / PDF</UiButton>
    </template>
    <template #filters>
      <div><label class="label">From</label><input type="date" class="input" /></div>
      <div><label class="label">To</label><input type="date" class="input" /></div>
      <div><label class="label">Employee</label><select class="input w-44"><option>All</option></select></div>
      <div><label class="label">Department</label><select class="input w-44"><option>All</option></select></div>
      <div><label class="label">Status</label><select class="input w-36"><option>All</option></select></div>
    </template>
  </ResourcePage>
</template>
