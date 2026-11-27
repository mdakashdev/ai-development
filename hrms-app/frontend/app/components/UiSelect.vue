<script setup lang="ts">
defineProps<{ id?: string; options: { value: string; label: string }[]; placeholder?: string; invalid?: boolean; disabled?: boolean }>();
const model = defineModel<string>();
</script>

<template>
  <select :id="id" v-model="model" :disabled="disabled" :aria-invalid="invalid || undefined" class="input" :class="invalid && 'input-error'">
    <option v-if="placeholder" value="" disabled>{{ placeholder }}</option>
    <option v-for="o in options" :key="o.value" :value="o.value">{{ o.label }}</option>
  </select>
</template>
