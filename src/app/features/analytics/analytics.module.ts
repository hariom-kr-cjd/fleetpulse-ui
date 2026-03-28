import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NgChartsModule } from 'ng2-charts';
import { SharedModule } from '../../shared/shared.module';
import { LayoutComponent } from '../../shared/components/layout/layout.component';
import { AnalyticsComponent } from './analytics.component';

const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [{ path: '', component: AnalyticsComponent }],
  },
];

@NgModule({
  declarations: [AnalyticsComponent],
  imports: [SharedModule, NgChartsModule, RouterModule.forChild(routes)],
})
export class AnalyticsModule {}
