import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { DriverRoutingModule } from './driver-routing.module';
import { MyTripsComponent } from './my-trips/my-trips.component';
import { ActiveTripComponent } from './active-trip/active-trip.component';
import { TripHistoryComponent } from './trip-history/trip-history.component';

@NgModule({
  declarations: [MyTripsComponent, ActiveTripComponent, TripHistoryComponent],
  imports: [SharedModule, DriverRoutingModule],
})
export class DriverModule {}
