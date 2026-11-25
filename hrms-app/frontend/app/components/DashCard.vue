<script setup lang="ts">
withDefaults(defineProps<{ title: string; state?: 'loading' | 'error' | 'ready' }>(), { state: 'ready' });
defineEmits<{ retry: [] }>();
</script>

<template>
  <UiCard class="flex flex-col p-6">
    <div class="mb-4 flex items-center justify-between"><h2 class="text-lg font-semibold text-slate-800">{{ title }}</h2><slot name="action" /></div>
    <div v-if="state === 'loading'" class="space-y-2"><div class="h-4 animate-pulse rounded bg-slate-100" /><div class="h-4 w-2/3 animate-pulse rounded bg-slate-100" /></div>
    <div v-else-if="state === 'error'" class="text-sm text-red-600">Couldn't load this card. <button class="underline" @click="$emit('retry')">Retry</button></div>
    <slot v-else />
  </UiCard>
</template>
