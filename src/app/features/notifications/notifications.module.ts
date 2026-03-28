import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { LayoutComponent } from '../../shared/components/layout/layout.component';
import { NotificationListComponent } from './notification-list.component';

const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [{ path: '', component: NotificationListComponent }],
  },
];

@NgModule({
  declarations: [NotificationListComponent],
  imports: [SharedModule, RouterModule.forChild(routes)],
})
export class NotificationsModule {}
