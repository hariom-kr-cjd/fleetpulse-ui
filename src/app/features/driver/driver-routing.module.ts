import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LayoutComponent } from '../../shared/components/layout/layout.component';
import { MyTripsComponent } from './my-trips/my-trips.component';
import { ActiveTripComponent } from './active-trip/active-trip.component';
import { TripHistoryComponent } from './trip-history/trip-history.component';

const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', component: MyTripsComponent },
      { path: 'trip/:id', component: ActiveTripComponent },
      { path: 'history', component: TripHistoryComponent },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DriverRoutingModule {}
