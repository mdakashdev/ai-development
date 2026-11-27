<script setup lang="ts">
const columns: TableColumn[] = [
  { key: 'name', label: 'Name' },
  { key: 'manager', label: 'Head' },
  { key: 'employees', label: 'Employees' },];
</script>

<template>
  <ResourcePage title="Departments" subtitle="Departments and reporting lines." full action-label="Add Department" :columns="columns" empty-title="No departments yet" />
</template>
