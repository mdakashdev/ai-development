<script setup lang="ts">
defineProps<{ tabs: { key: string; label: string }[] }>();
const model = defineModel<string>({ required: true });
</script>

<template>
  <div role="tablist" class="mb-5 flex gap-1 border-b border-slate-200">
    <button
      v-for="t in tabs" :key="t.key" role="tab" type="button" :aria-selected="model === t.key"
      class="-mb-px border-b-2 px-4 py-2.5 text-[15px] font-medium transition-colors"
      :class="model === t.key ? 'border-slate-800 text-slate-900' : 'border-transparent text-slate-500 hover:text-slate-800'"
      @click="model = t.key"
    >{{ t.label }}</button>
  </div>
</template>
