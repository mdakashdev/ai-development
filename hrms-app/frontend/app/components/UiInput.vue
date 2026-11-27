<script setup lang="ts">
defineProps<{ id?: string; type?: string; placeholder?: string; invalid?: boolean; disabled?: boolean }>();
const model = defineModel<string>();
</script>

<template>
  <input :id="id" v-model="model" :type="type ?? 'text'" :placeholder="placeholder" :disabled="disabled" :aria-invalid="invalid || undefined" class="input" :class="invalid && 'input-error'" />
</template>
