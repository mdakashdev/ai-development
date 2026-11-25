import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
// MVP modules
import { AuthModule } from './auth/auth.module.js';
import { UsersModule } from './users/users.module.js';
import { DepartmentsModule } from './departments/departments.module.js';
import { AttendanceModule } from './attendance/attendance.module.js';
import { LeaveModule } from './leave/leave.module.js';
import { WfhModule } from './wfh/wfh.module.js';
import { HolidaysModule } from './holidays/holidays.module.js';
import { DashboardModule } from './dashboard/dashboard.module.js';
// Full Version modules
import { WorkflowModule } from './workflow/workflow.module.js';
import { ApprovalsModule } from './approvals/approvals.module.js';
import { ReconciliationModule } from './reconciliation/reconciliation.module.js';
import { DevicesModule } from './devices/devices.module.js';
import { ReportsModule } from './reports/reports.module.js';
import { NotificationsModule } from './notifications/notifications.module.js';
import { AuditModule } from './audit/audit.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    AuthModule, UsersModule, DepartmentsModule, AttendanceModule, LeaveModule, WfhModule, HolidaysModule, DashboardModule,
    WorkflowModule, ApprovalsModule, ReconciliationModule, DevicesModule, ReportsModule, NotificationsModule, AuditModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
