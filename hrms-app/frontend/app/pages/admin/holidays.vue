<script setup lang="ts">
const columns: TableColumn[] = [
  { key: 'date', label: 'Date' },
  { key: 'name', label: 'Name' },
  { key: 'isOptional', label: 'Optional' },];
</script>

<template>
  <ResourcePage title="Holidays" subtitle="Public and company holiday calendar." action-label="Add Holiday" :columns="columns" empty-title="No holidays yet" />
</template>
