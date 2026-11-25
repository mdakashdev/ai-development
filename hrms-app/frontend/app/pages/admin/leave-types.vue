<script setup lang="ts">
const columns: TableColumn[] = [
  { key: 'name', label: 'Name' },
  { key: 'yearlyQuota', label: 'Yearly Quota' },
  { key: 'isPaid', label: 'Paid' },
  { key: 'carryForward', label: 'Carry Forward' },];
</script>

<template>
  <ResourcePage title="Leave Types" subtitle="Leave types and yearly quotas." action-label="Add Leave Type" :columns="columns" empty-title="No leave types yet" />
</template>
