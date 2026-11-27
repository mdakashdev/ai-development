<script setup lang="ts">
defineProps<{ id?: string; label: string; disabled?: boolean }>();
const model = defineModel<boolean>();
</script>

<template>
  <label class="flex items-center gap-2 text-[15px] text-slate-700" :for="id">
    <input :id="id" v-model="model" type="checkbox" :disabled="disabled" class="h-4 w-4 rounded border-slate-300 accent-slate-700" />
    {{ label }}
  </label>
</template>
