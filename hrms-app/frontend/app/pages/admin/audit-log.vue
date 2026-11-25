<script setup lang="ts">
const columns: TableColumn[] = [
  { key: 'createdAt', label: 'When' },
  { key: 'actor', label: 'Actor' },
  { key: 'action', label: 'Action' },
  { key: 'entity', label: 'Entity' },
  { key: 'entityId', label: 'Entity ID' },];
</script>

<template>
  <ResourcePage title="Audit Log" subtitle="Approvals, reconciliations, role and configuration changes." full :columns="columns" empty-title="No audit log yet" />
</template>
