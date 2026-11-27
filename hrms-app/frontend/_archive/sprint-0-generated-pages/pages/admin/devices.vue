<script setup lang="ts">
const columns: TableColumn[] = [
  { key: 'name', label: 'Name' },
  { key: 'serial', label: 'Serial' },
  { key: 'ip', label: 'IP' },
  { key: 'location', label: 'Location' },
  { key: 'lastSyncAt', label: 'Last Sync' },
  { key: 'status', label: 'Status' },];
</script>

<template>
  <ResourcePage title="Devices" subtitle="Attendance devices, sync status and unmapped users." full action-label="Register Device" :columns="columns" empty-title="No devices yet" />
</template>
