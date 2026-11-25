<script setup lang="ts">
const columns: TableColumn[] = [
  { key: 'name', label: 'Name' },
  { key: 'requestType', label: 'Request Type' },
  { key: 'steps', label: 'Steps' },
  { key: 'isDefault', label: 'Default' },];
</script>

<template>
  <ResourcePage title="Workflows" subtitle="Approval workflows and employee assignment." full action-label="New Workflow" :columns="columns" empty-title="No workflows yet" />
</template>
