import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DriverDashboardService } from '../services/driver-dashboard.service';
import { Trip, TimelineEntry } from '../../../core/models/api.models';
import { MapMarker } from '../../../shared/components/map-viewer/map-viewer.component';

@Component({
  selector: 'app-active-trip',
  templateUrl: './active-trip.component.html',
  styleUrls: ['./active-trip.component.scss'],
})
export class ActiveTripComponent implements OnInit {
  trip: Trip | null = null;
  markers: MapMarker[] = [];
  mapCenter: [number, number] = [20.5937, 78.9629];
  loading = true;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly driverService: DriverDashboardService
  ) {}

  ngOnInit(): void {
    const tripId = this.route.snapshot.paramMap.get('id');
    if (tripId) {
      this.loadTrip(tripId);
    }
  }

  private loadTrip(tripId: string): void {
    this.loading = true;
    this.driverService.getTripById(tripId).subscribe({
      next: (res) => {
        this.trip = res.data ?? null;
        if (this.trip) {
          this.buildMarkers(this.trip);
        }
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      },
    });
  }

  private buildMarkers(trip: Trip): void {
    const built: MapMarker[] = [
      {
        lat: trip.origin.lat,
        lng: trip.origin.lng,
        label: `Origin: ${trip.origin.address}`,
        color: '#66bb6a',
      },
      {
        lat: trip.destination.lat,
        lng: trip.destination.lng,
        label: `Destination: ${trip.destination.address}`,
        color: '#ef5350',
      },
    ];

    for (const cp of trip.checkpoints) {
      built.push({
        lat: cp.lat,
        lng: cp.lng,
        label: `Checkpoint: ${cp.address}`,
        color: '#42a5f5',
      });
    }

    this.markers = built;
    this.mapCenter = [trip.origin.lat, trip.origin.lng];
  }

  markCheckpoint(): void {
    if (!this.trip) return;
    this.driverService.markCheckpoint(this.trip._id).subscribe({
      next: (res) => {
        this.trip = res.data ?? this.trip;
        if (this.trip) {
          this.buildMarkers(this.trip);
        }
      },
    });
  }

  completeTrip(): void {
    if (!this.trip) return;
    this.driverService.completeTrip(this.trip._id).subscribe({
      next: () => {
        this.router.navigate(['/driver']);
      },
    });
  }

  get timelineEntries(): readonly TimelineEntry[] {
    return this.trip?.timeline ?? [];
  }
}
