import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { FleetManagerRoutingModule } from './fleet-manager-routing.module';
import { FleetService } from './services/fleet.service';
import { FmDashboardComponent } from './dashboard/fm-dashboard.component';
import { TripListComponent } from './trips/trip-list.component';
import { TripDetailComponent } from './trips/trip-detail.component';
import { TripCreateDialogComponent } from './trips/trip-create-dialog.component';
import { DriverListComponent } from './drivers/driver-list.component';
import { VehicleListComponent } from './vehicles/vehicle-list.component';
import { VehicleFormDialogComponent } from './vehicles/vehicle-form-dialog.component';

@NgModule({
  declarations: [
    FmDashboardComponent,
    TripListComponent,
    TripDetailComponent,
    TripCreateDialogComponent,
    DriverListComponent,
    VehicleListComponent,
    VehicleFormDialogComponent,
  ],
  imports: [SharedModule, FleetManagerRoutingModule],
  providers: [FleetService],
})
export class FleetManagerModule {}
