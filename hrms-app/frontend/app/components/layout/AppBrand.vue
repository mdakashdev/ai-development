<script setup lang="ts">
withDefaults(defineProps<{ compact?: boolean }>(), { compact: false })
</script>

<template>
  <div class="flex min-w-0 items-center gap-3">
    <span
      aria-hidden="true"
      class="flex size-9 shrink-0 items-center justify-center rounded-lg bg-linear-to-b from-white to-gray-200 text-lg font-bold text-ink shadow-md shadow-gray-300/70 ring-1 ring-black/5"
    >
      H
    </span>
    <span
      class="truncate text-2xl font-semibold tracking-tight text-ink"
      :class="{ 'sr-only': compact }"
    >
      HRMS
    </span>
  </div>
</template>
