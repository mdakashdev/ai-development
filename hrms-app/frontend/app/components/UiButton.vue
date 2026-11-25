<script setup lang="ts">
// primary = dark slate ("Update Now"), outline = blue ("Start Break" on Today's Attendance),
// soft = light green ("Start Break" on Dashboard), ghost = plain.
withDefaults(defineProps<{ variant?: 'primary' | 'outline' | 'soft' | 'ghost'; type?: 'button' | 'submit' }>(), { variant: 'primary', type: 'button' });
const styles = {
  primary: 'bg-slate-700 text-white hover:bg-slate-800 font-semibold',
  outline: 'border border-blue-500 bg-white text-blue-600 hover:bg-blue-50 font-semibold',
  soft: 'bg-emerald-100 text-emerald-600 hover:bg-emerald-200 font-medium',
  ghost: 'text-slate-700 hover:bg-slate-100 font-medium',
};
</script>

<template>
  <button :type="type" class="inline-flex items-center justify-center gap-2 rounded-md px-4 py-2.5 text-[15px] transition-colors disabled:cursor-not-allowed disabled:opacity-50" :class="styles[variant]">
    <slot />
  </button>
</template>
