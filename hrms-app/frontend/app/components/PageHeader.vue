<script setup lang="ts">
// Title block + divider, as in both references (30px bold title, grey subtitle, rule below).
defineProps<{ title: string; subtitle?: string }>();
</script>

<template>
  <header class="mb-6 border-b-2 border-slate-200 pb-5">
    <div class="flex flex-wrap items-center gap-x-3 gap-y-2">
      <h1 class="text-3xl font-bold leading-9 text-slate-800">{{ title }}</h1>
      <slot name="badge" />
      <div class="ml-auto flex items-center gap-2"><slot name="actions" /></div>
    </div>
    <p v-if="subtitle" class="text-base text-slate-500">{{ subtitle }}</p>
  </header>
</template>
