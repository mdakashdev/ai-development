<script setup lang="ts">
const columns: TableColumn[] = [
  { key: 'employeeCode', label: 'Code' },
  { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'role', label: 'Role' },
  { key: 'department', label: 'Department' },
  { key: 'status', label: 'Status' },];
</script>

<template>
  <ResourcePage title="Employees" subtitle="Create, edit and deactivate accounts; assign roles." action-label="Add Employee" :columns="columns" empty-title="No employees yet" />
</template>
