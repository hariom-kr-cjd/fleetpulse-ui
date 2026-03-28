import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FleetService } from '../services/fleet.service';
import { Trip } from '../../../core/models/api.models';
import { MapMarker } from '../../../shared/components/map-viewer/map-viewer.component';

@Component({
  selector: 'app-trip-detail',
  templateUrl: './trip-detail.component.html',
  styleUrls: ['./trip-detail.component.scss'],
})
export class TripDetailComponent implements OnInit {
  trip: Trip | null = null;
  mapMarkers: MapMarker[] = [];
  loading = true;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly fleetService: FleetService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadTrip(id);
    }
  }

  get driverName(): string {
    if (!this.trip) {
      return '';
    }
    return typeof this.trip.driver === 'object' ? this.trip.driver.name : 'N/A';
  }

  get vehicleInfo(): string {
    if (!this.trip) {
      return '';
    }
    if (typeof this.trip.vehicle === 'object') {
      const v = this.trip.vehicle;
      return `${v.registrationNumber} (${v.make} ${v.model})`;
    }
    return 'N/A';
  }

  private loadTrip(id: string): void {
    this.fleetService.getTripById(id).subscribe({
      next: (res) => {
        if (res.success && res.data) {
          this.trip = res.data;
          this.buildMarkers();
        }
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      },
    });
  }

  private buildMarkers(): void {
    if (!this.trip) {
      return;
    }
    const markers: MapMarker[] = [
      {
        lat: this.trip.origin.lat,
        lng: this.trip.origin.lng,
        label: `Origin: ${this.trip.origin.address}`,
        color: '#4caf50',
      },
      {
        lat: this.trip.destination.lat,
        lng: this.trip.destination.lng,
        label: `Destination: ${this.trip.destination.address}`,
        color: '#f44336',
      },
    ];

    for (const cp of this.trip.checkpoints) {
      markers.push({
        lat: cp.lat,
        lng: cp.lng,
        label: `Checkpoint: ${cp.address}`,
        color: '#2196f3',
      });
    }

    this.mapMarkers = markers;
  }
}
