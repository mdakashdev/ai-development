<script setup lang="ts">
defineProps<{ align?: 'left' | 'right' }>();
const open = ref(false);
const root = ref<HTMLElement>();
const onDoc = (e: MouseEvent) => { if (root.value && !root.value.contains(e.target as Node)) open.value = false; };
const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') open.value = false; };
onMounted(() => { document.addEventListener('click', onDoc); document.addEventListener('keydown', onKey); });
onBeforeUnmount(() => { document.removeEventListener('click', onDoc); document.removeEventListener('keydown', onKey); });
</script>

<template>
  <div ref="root" class="relative">
    <slot name="trigger" :open="open" :toggle="() => (open = !open)" />
    <div v-if="open" class="absolute z-50 mt-2 min-w-64 rounded-xl border border-slate-200 bg-white p-1 shadow-lg" :class="align === 'left' ? 'left-0' : 'right-0'">
      <slot :close="() => (open = false)" />
    </div>
  </div>
</template>
