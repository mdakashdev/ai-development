<script setup lang="ts">
// Dashboard — SRS §3.2 (FR-DASH-01…09), laid out per follow-design.png. Each card loads independently.
const { user, can } = useCurrentUser();
const today = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

const missed = useDashboardCard('missed', { count: 0 });
const leave = useDashboardCard('pending-leave', { count: 0 });
const wfh = useDashboardCard('pending-wfh', { count: 0 });
const approvals = useDashboardCard('pending-approvals', { count: 0 });
const holidays = useDashboardCard('holidays', [] as { date: string; name: string }[]);
const status = useDashboardCard('today-status', { signedIn: false, firstSignIn: null as string | null, lastSignOut: null as string | null });
const balance = useDashboardCard('leave-balance', [] as { type: string; remaining: number; allocated: number }[]);
const summary = useDashboardCard('month-summary', { present: 0, absent: 0, leave: 0, wfh: 0, late: 0 });
const summaryItems = [['present', 'Present'], ['absent', 'Absent'], ['leave', 'On Leave'], ['wfh', 'WFH'], ['late', 'Late']] as const;
const remarks = ref('');
const quick = () => { /* TODO: POST /attendance/sign-in | sign-out with { remarks } (FR-ATT-01/02) */ };
</script>

<template>
  <div>
    <PageHeader :title="`Welcome back, ${user.firstName}`" subtitle="Wishing you a day filled with joy!">
      <template #badge><span class="rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 text-base text-slate-800">{{ today }}</span></template>
    </PageHeader>

    <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      <StatCard label="Missed Attendance" :value="missed.data.value.count" icon="alert" tone="red" to="/attendance/all?status=missed" :state="missed.state.value" @retry="missed.refresh()" />
      <StatCard label="Pending Leave Requests" :value="leave.data.value.count" icon="warning" tone="amber" to="/leave/request" :state="leave.state.value" @retry="leave.refresh()" />
      <StatCard label="Pending WFH Requests" :value="wfh.data.value.count" icon="home" tone="orange" to="/leave/request?tab=wfh" :state="wfh.state.value" @retry="wfh.refresh()" />
      <StatCard label="Holidays" :value="holidays.data.value.length" icon="leave" tone="violet" :state="holidays.state.value" @retry="holidays.refresh()" />
      <StatCard v-if="can(['approver', 'hr', 'admin'])" label="Pending Approvals" :value="approvals.data.value.count" icon="clipboard" tone="blue" to="/leave/approve" :state="approvals.state.value" @retry="approvals.refresh()" />
    </div>

    <UiCard class="mt-8 p-6">
      <div class="grid gap-4 md:grid-cols-2">
        <div class="rounded-xl border border-slate-200 p-6">
          <div class="text-base font-medium text-slate-800">Your In Time</div>
          <div class="mt-5 text-2xl font-bold leading-8 tabular-nums">{{ status.data.value.firstSignIn ?? '--:--:--' }}</div>
          <div class="text-base text-slate-600">Office HQ</div>
        </div>
        <div class="rounded-xl border border-slate-200 p-6">
          <div class="text-base font-medium text-slate-800">Your Out Time</div>
          <div class="mt-5 text-2xl font-bold leading-8 tabular-nums">{{ status.data.value.lastSignOut ?? '--:--:--' }}</div>
          <div class="text-base text-slate-600">Office HQ</div>
        </div>
      </div>
      <div class="mt-8 text-base text-slate-500">Today's status: <b class="font-semibold text-slate-800">{{ status.data.value.signedIn ? 'Signed in' : 'Not signed in' }}</b></div>
      <div class="mt-3 flex flex-col gap-3 sm:flex-row">
        <input v-model="remarks" type="text" placeholder="Remarks (optional)" class="input flex-1" />
        <UiButton variant="soft" class="px-8" @click="quick">{{ status.data.value.signedIn ? 'Sign Out' : 'Sign In' }}</UiButton>
      </div>
    </UiCard>

    <div class="mt-6 grid gap-6 lg:grid-cols-3">
      <DashCard title="This Month Summary" :state="summary.state.value" @retry="summary.refresh()">
        <dl class="grid grid-cols-5 gap-2 text-center">
          <div v-for="[k, l] in summaryItems" :key="k"><dd class="text-2xl font-bold tabular-nums">{{ summary.data.value[k] }}</dd><dt class="text-sm text-slate-600">{{ l }}</dt></div>
        </dl>
      </DashCard>
      <DashCard title="Leave Balance" :state="balance.state.value" @retry="balance.refresh()">
        <ul v-if="balance.data.value.length" class="space-y-3 text-base">
          <li v-for="b in balance.data.value" :key="b.type" class="flex justify-between"><span>{{ b.type }}</span><span class="text-slate-600">{{ b.remaining }} / {{ b.allocated }} days</span></li>
        </ul>
        <p v-else class="text-base text-slate-500">No data available</p>
      </DashCard>
      <DashCard title="Upcoming Holidays" :state="holidays.state.value" @retry="holidays.refresh()">
        <ul v-if="holidays.data.value.length" class="space-y-3 text-base">
          <li v-for="h in holidays.data.value" :key="h.date" class="flex justify-between"><span>{{ h.name }}</span><span class="text-slate-600">{{ h.date }}</span></li>
        </ul>
        <p v-else class="text-base text-slate-500">No data available</p>
      </DashCard>
    </div>
  </div>
</template>
