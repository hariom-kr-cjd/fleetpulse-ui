import { Component, OnInit } from '@angular/core';
import { FleetService } from '../services/fleet.service';
import {
  DashboardStats,
  Trip,
  Vehicle,
} from '../../../core/models/api.models';
import { MapMarker } from '../../../shared/components/map-viewer/map-viewer.component';

@Component({
  selector: 'app-fm-dashboard',
  templateUrl: './fm-dashboard.component.html',
  styleUrls: ['./fm-dashboard.component.scss'],
})
export class FmDashboardComponent implements OnInit {
  stats: DashboardStats | null = null;
  fleetMarkers: MapMarker[] = [];
  activeTrips: Trip[] = [];
  loading = true;

  constructor(private readonly fleetService: FleetService) {}

  ngOnInit(): void {
    this.loadDashboard();
  }

  private loadDashboard(): void {
    this.fleetService.getDashboardStats().subscribe({
      next: (res) => {
        if (res.success && res.data) {
          this.stats = res.data;
        }
      },
    });

    this.fleetService.getFleetMap().subscribe({
      next: (res) => {
        if (res.success && res.data) {
          this.fleetMarkers = res.data
            .filter((v) => v.currentLocation)
            .map((v) => ({
              lat: v.currentLocation!.lat,
              lng: v.currentLocation!.lng,
              label: `${v.registrationNumber} (${v.status})`,
              color: this.getVehicleColor(v.status),
            }));
        }
      },
    });

    this.fleetService
      .getTrips({ page: 1, limit: 10, status: 'in_progress' })
      .subscribe({
        next: (res) => {
          if (res.success) {
            this.activeTrips = res.data;
          }
          this.loading = false;
        },
        error: () => {
          this.loading = false;
        },
      });
  }

  private getVehicleColor(status: string): string {
    switch (status) {
      case 'on_trip':
        return '#4caf50';
      case 'idle':
        return '#ffc107';
      case 'maintenance':
        return '#f44336';
      default:
        return '#9e9e9e';
    }
  }
}
