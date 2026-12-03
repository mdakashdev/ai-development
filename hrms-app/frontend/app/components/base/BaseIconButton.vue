<script setup lang="ts">
/**
 * Round outlined icon button — matches the sidebar collapse control
 * in the reference design. Icon is passed via the default slot.
 */
defineProps<{
  label: string
}>()
</script>

<template>
  <button
    type="button"
    :aria-label="label"
    :title="label"
    class="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-line-strong bg-canvas text-ink transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
  >
    <slot />
  </button>
</template>
