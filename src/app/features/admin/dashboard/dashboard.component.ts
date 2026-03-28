import { Component, OnInit } from '@angular/core';
import { DashboardStats, Vehicle } from '../../../core/models/api.models';
import { MapMarker } from '../../../shared/components/map-viewer/map-viewer.component';
import { AdminService } from '../services/admin.service';

interface KpiCard {
  readonly title: string;
  readonly value: number;
  readonly icon: string;
  readonly suffix?: string;
}

const VEHICLE_STATUS_COLORS: Record<string, string> = {
  idle: '#ffd54f',
  on_trip: '#66bb6a',
  maintenance: '#ef5350',
};

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit {
  stats: DashboardStats | null = null;
  kpiCards: readonly KpiCard[] = [];
  fleetMarkers: MapMarker[] = [];
  loading = true;

  constructor(private readonly adminService: AdminService) {}

  ngOnInit(): void {
    this.loadDashboard();
  }

  private loadDashboard(): void {
    this.loading = true;

    this.adminService.getDashboardStats().subscribe({
      next: (res) => {
        if (res.success && res.data) {
          this.stats = res.data;
          this.kpiCards = [
            { title: 'Total Trips', value: res.data.totalTrips, icon: 'directions_car' },
            { title: 'Active Drivers', value: res.data.activeDrivers, icon: 'people' },
            { title: 'Vehicles In Use', value: res.data.vehiclesInUse, icon: 'local_shipping' },
            { title: 'Avg Duration', value: res.data.avgTripDuration, icon: 'schedule', suffix: ' min' },
          ];
        }
      },
    });

    this.adminService.getFleetMap().subscribe({
      next: (res) => {
        if (res.success && res.data) {
          this.fleetMarkers = res.data
            .filter((v) => v.currentLocation)
            .map((v) => ({
              lat: v.currentLocation!.lat,
              lng: v.currentLocation!.lng,
              label: `${v.registrationNumber} (${v.status})`,
              color: VEHICLE_STATUS_COLORS[v.status] || '#90a4ae',
            }));
        }
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      },
    });
  }
}
