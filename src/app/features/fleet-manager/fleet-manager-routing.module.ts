import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LayoutComponent } from '../../shared/components/layout/layout.component';
import { FmDashboardComponent } from './dashboard/fm-dashboard.component';
import { TripListComponent } from './trips/trip-list.component';
import { TripDetailComponent } from './trips/trip-detail.component';
import { DriverListComponent } from './drivers/driver-list.component';
import { VehicleListComponent } from './vehicles/vehicle-list.component';

const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', component: FmDashboardComponent },
      { path: 'trips', component: TripListComponent },
      { path: 'trips/:id', component: TripDetailComponent },
      { path: 'drivers', component: DriverListComponent },
      { path: 'vehicles', component: VehicleListComponent },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FleetManagerRoutingModule {}
