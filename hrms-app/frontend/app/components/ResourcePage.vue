<script setup lang="ts">
// Standard list page: header + optional filters + data table. Most pages in the app are built from this.
withDefaults(defineProps<{
  title: string; subtitle?: string; columns: TableColumn[]; rows?: Record<string, any>[];
  actionLabel?: string; full?: boolean; loading?: boolean; error?: string | null; emptyTitle?: string; emptyText?: string;
}>(), { rows: () => [] });
defineEmits<{ action: [] }>();
</script>

<template>
  <div>
    <PageHeader :title="title" :subtitle="subtitle">
      <template #actions>
        <slot name="actions" />
        <UiButton v-if="actionLabel" @click="$emit('action')"><AppIcon name="plus" class="h-4 w-4" />{{ actionLabel }}</UiButton>
      </template>
    </PageHeader>
    <UiNotice v-if="full">Full Version feature — layout preview only. It is not part of the MVP release (SRS §9).</UiNotice>
    <UiCard class="p-5 sm:p-6">
      <div v-if="$slots.filters" class="mb-4 flex flex-wrap items-end gap-3"><slot name="filters" /></div>
      <UiDataTable :columns="columns" :rows="rows" :loading="loading" :error="error" :empty-title="emptyTitle" :empty-text="emptyText">
        <template v-for="c in columns" :key="c.key" #[`cell-${c.key}`]="sp">
          <slot :name="`cell-${c.key}`" v-bind="sp">{{ sp.value ?? '—' }}</slot>
        </template>
      </UiDataTable>
    </UiCard>
  </div>
</template>
