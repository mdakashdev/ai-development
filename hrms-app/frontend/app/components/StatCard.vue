<script setup lang="ts">
// Dashboard stat tile — 46px pastel icon box, 24px bold value, grey label (follow-design.png).
withDefaults(defineProps<{
  label: string; value: string | number; icon: string; tone: 'red' | 'amber' | 'orange' | 'violet' | 'green' | 'blue';
  to?: string; state?: 'loading' | 'error' | 'ready';
}>(), { state: 'ready' });
defineEmits<{ retry: [] }>();
const tones = {
  red: 'bg-red-100 text-red-500', amber: 'bg-amber-100 text-amber-500', orange: 'bg-amber-100 text-orange-500',
  violet: 'bg-violet-100 text-violet-500', green: 'bg-emerald-100 text-emerald-500', blue: 'bg-sky-100 text-sky-500',
};
</script>

<template>
  <component :is="to ? 'NuxtLink' : 'div'" :to="to" class="block">
    <UiCard class="flex min-h-[124px] items-center gap-4 px-5 py-4 transition-shadow" :class="to && 'hover:shadow-md'">
      <div class="grid h-[46px] w-[46px] shrink-0 place-items-center rounded-xl" :class="tones[tone]"><AppIcon :name="icon" class="h-6 w-6" :stroke-width="1.5" /></div>
      <div class="min-w-0 flex-1">
        <div v-if="state === 'loading'" class="h-7 w-12 animate-pulse rounded bg-slate-100" />
        <div v-else-if="state === 'error'" class="text-sm font-medium text-red-600">Failed to load <button class="underline" @click.prevent="$emit('retry')">Retry</button></div>
        <div v-else class="text-2xl font-bold leading-8 text-slate-800">{{ value }}</div>
        <div class="text-base leading-6 text-slate-600">{{ label }}</div>
      </div>
    </UiCard>
  </component>
</template>
