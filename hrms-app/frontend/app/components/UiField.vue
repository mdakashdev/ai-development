<script setup lang="ts">
// Label + control + hint/error wrapper. Every form field in the app goes through this.
defineProps<{ label?: string; id?: string; error?: string; hint?: string; required?: boolean }>();
</script>

<template>
  <div>
    <label v-if="label" :for="id" class="label">{{ label }}<span v-if="required" class="text-red-500"> *</span></label>
    <slot />
    <p v-if="error" role="alert" class="mt-1.5 text-sm text-red-600">{{ error }}</p>
    <p v-else-if="hint" class="mt-1.5 text-sm text-slate-500">{{ hint }}</p>
  </div>next amra ki korbo seta niye, amra shahin vai er sathe bosbo
</template>
