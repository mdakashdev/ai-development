<script setup lang="ts">
defineProps<{ id?: string; rows?: number; placeholder?: string; invalid?: boolean; disabled?: boolean }>();
const model = defineModel<string>();
</script>

<template>
  <textarea :id="id" v-model="model" :rows="rows ?? 3" :placeholder="placeholder" :disabled="disabled" :aria-invalid="invalid || undefined" class="input" :class="invalid && 'input-error'" />
</template>
