import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DriverDashboardService } from '../services/driver-dashboard.service';
import { Trip } from '../../../core/models/api.models';

@Component({
  selector: 'app-my-trips',
  templateUrl: './my-trips.component.html',
  styleUrls: ['./my-trips.component.scss'],
})
export class MyTripsComponent implements OnInit {
  trips: readonly Trip[] = [];
  isAvailable = true;
  loading = true;

  constructor(
    private readonly driverService: DriverDashboardService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.loadTrips();
  }

  loadTrips(): void {
    this.loading = true;
    this.driverService.getMyTrips().subscribe({
      next: (res) => {
        this.trips = res.data ?? [];
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      },
    });
  }

  toggleAvailability(): void {
    this.isAvailable = !this.isAvailable;
    this.driverService.updateAvailability(this.isAvailable).subscribe();
  }

  startTrip(trip: Trip): void {
    this.driverService.startTrip(trip._id).subscribe({
      next: () => {
        this.router.navigate(['/driver/trip', trip._id]);
      },
    });
  }

  openTrip(trip: Trip): void {
    if (trip.status === 'in_progress') {
      this.router.navigate(['/driver/trip', trip._id]);
    }
  }
}
