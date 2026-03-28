import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { AdminRoutingModule } from './admin-routing.module';
import { DashboardComponent } from './dashboard/dashboard.component';
import { UserListComponent } from './user-management/user-list.component';
import { UserFormDialogComponent } from './user-management/user-form-dialog.component';
import { AuditLogComponent } from './audit-log/audit-log.component';

@NgModule({
  declarations: [
    DashboardComponent,
    UserListComponent,
    UserFormDialogComponent,
    AuditLogComponent,
  ],
  imports: [SharedModule, AdminRoutingModule],
})
export class AdminModule {}
