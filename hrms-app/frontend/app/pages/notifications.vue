<script setup lang="ts">
// Notification centre — SRS §6.4 (MVP: dashboard counts; Full: notification centre).
const columns: TableColumn[] = [{ key: 'message', label: 'Message' }, { key: 'type', label: 'Type' }, { key: 'createdAt', label: 'When', sortable: true }];
</script>

<template>
  <ResourcePage title="Notifications" :columns="columns" empty-title="You're all caught up" empty-text="New approvals and decisions will appear here." />
</template>
