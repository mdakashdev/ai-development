<script setup lang="ts">
// Status values per SRS §5.2.
const props = defineProps<{ status: string }>();
const map: Record<string, string> = {
  PENDING: 'bg-amber-50 text-amber-700',
  APPROVED: 'bg-emerald-50 text-emerald-700',
  REJECTED: 'bg-red-50 text-red-700',
  CANCELLED: 'bg-slate-100 text-slate-600',
  COMPLETE: 'bg-emerald-50 text-emerald-700',
  OPEN: 'bg-sky-50 text-sky-700',
  MISSED: 'bg-red-50 text-red-700',
};
const label = computed(() => props.status.charAt(0) + props.status.slice(1).toLowerCase());
</script>

<template>
  <span class="inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium" :class="map[status] ?? 'bg-slate-100 text-slate-600'">{{ label }}</span>
</template>
