<script setup lang="ts">
// Today's Attendance — SRS §3.3 (FR-ATT), laid out per example-design.png. Server sets all timestamps (FR-ATT-05).
const now = ref<Date>();
let timer: ReturnType<typeof setInterval>;
onMounted(() => { now.value = new Date(); timer = setInterval(() => (now.value = new Date()), 1000); });
onBeforeUnmount(() => clearInterval(timer));
const dateText = computed(() => (now.value ?? new Date()).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }));
const timeText = computed(() => now.value?.toLocaleTimeString('en-US') ?? '--:--:--');

const inTime = ref<string | null>(null);  // TODO: GET /attendance/today
const outTime = ref<string | null>(null);
const sessions = ref<Record<string, any>[]>([]); // one open session max (FR-ATT-03)
const columns: TableColumn[] = [
  { key: 'start', label: 'Start Time' }, { key: 'end', label: 'End Time' },
  { key: 'duration', label: 'Duration' }, { key: 'remarks', label: 'Remarks' },
];
const signIn = () => { /* TODO: POST /attendance/sign-in */ };
const updateOut = () => { /* TODO: POST /attendance/sign-out */ };
const startBreak = () => { /* TODO: sign-out then new session (break out/in, FR-ATT-03) */ };
</script>

<template>
  <div>
    <PageHeader title="Today's Attendance" subtitle="Your daily attendance at the work site" />

    <div class="flex flex-col gap-6 xl:flex-row xl:items-start xl:justify-between">
      <div class="space-y-3">
        <div class="flex items-center gap-3 text-xl font-bold"><AppIcon name="attendance" class="h-5 w-5 text-slate-500" />{{ dateText }}</div>
        <div class="flex items-center gap-3 text-base"><AppIcon name="clock" class="h-5 w-5 text-slate-500" /><span class="tabular-nums">{{ timeText }}</span></div>
        <div class="flex items-center gap-3 text-base"><AppIcon name="pin" class="h-5 w-5 text-slate-500" />Location access required</div>
      </div>
      <div class="flex flex-col gap-4 sm:flex-row">
        <div class="min-h-[134px] rounded-xl border border-slate-200 bg-white p-6 sm:w-[300px]">
          <div class="text-base font-medium">Your In Time</div>
          <div v-if="inTime" class="mt-4 text-lg font-bold tabular-nums">{{ inTime }}</div>
          <UiButton v-else class="mt-3 w-full" @click="signIn">Sign In</UiButton>
        </div>
        <div class="min-h-[134px] rounded-xl border border-slate-200 bg-white p-6 sm:w-[284px]">
          <div class="text-base font-medium">Your Out Time</div>
          <div class="mt-3 text-lg font-bold tabular-nums">{{ outTime ?? '--:--:--' }}</div>
          <UiButton class="mt-1 w-full" @click="updateOut">Update Now</UiButton>
        </div>
      </div>
    </div>

    <UiCard class="mt-16">
      <div class="flex items-center justify-between px-6 py-6">
        <h2 class="text-xl font-semibold text-slate-800">Break Time</h2>
        <UiButton variant="outline" @click="startBreak">Start Break</UiButton>
      </div>
      <UiDataTable :columns="columns" :rows="sessions" :searchable="false" bare />
    </UiCard>
  </div>
</template>
