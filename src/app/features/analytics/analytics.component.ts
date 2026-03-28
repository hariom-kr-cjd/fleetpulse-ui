import { Component, OnInit } from '@angular/core';
import { ChartConfiguration, ChartData } from 'chart.js';
import { ApiService } from '../../core/services/api.service';
import { ApiResponse } from '../../core/models/api.models';

interface TripAnalytics {
  pending: number;
  in_progress: number;
  completed: number;
  cancelled: number;
}

interface VehicleAnalytics {
  idle: number;
  on_trip: number;
  maintenance: number;
}

interface DriverPerformance {
  name: string;
  completedTrips: number;
}

@Component({
  selector: 'app-analytics',
  templateUrl: './analytics.component.html',
  styleUrls: ['./analytics.component.scss'],
})
export class AnalyticsComponent implements OnInit {
  loading = true;

  tripChartData: ChartData<'bar'> = { labels: [], datasets: [] };
  tripChartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    plugins: {
      legend: { display: false },
      title: { display: false },
    },
    scales: {
      x: { ticks: { color: '#b0b0c0' }, grid: { color: '#2a2a5a' } },
      y: {
        ticks: { color: '#b0b0c0' },
        grid: { color: '#2a2a5a' },
        beginAtZero: true,
      },
    },
  };

  vehicleChartData: ChartData<'doughnut'> = { labels: [], datasets: [] };
  vehicleChartOptions: ChartConfiguration<'doughnut'>['options'] = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom',
        labels: { color: '#b0b0c0' },
      },
    },
  };

  driverChartData: ChartData<'bar'> = { labels: [], datasets: [] };
  driverChartOptions: ChartConfiguration<'bar'>['options'] = {
    indexAxis: 'y',
    responsive: true,
    plugins: {
      legend: { display: false },
    },
    scales: {
      x: {
        ticks: { color: '#b0b0c0' },
        grid: { color: '#2a2a5a' },
        beginAtZero: true,
      },
      y: { ticks: { color: '#b0b0c0' }, grid: { color: '#2a2a5a' } },
    },
  };

  constructor(private readonly api: ApiService) {}

  ngOnInit(): void {
    this.loadAnalytics();
  }

  private loadAnalytics(): void {
    this.loading = true;
    let completed = 0;

    const checkDone = (): void => {
      completed++;
      if (completed >= 3) {
        this.loading = false;
      }
    };

    this.api
      .get<ApiResponse<TripAnalytics>>('/analytics/trips')
      .subscribe({
        next: (res) => {
          if (res.data) {
            this.buildTripChart(res.data);
          }
          checkDone();
        },
        error: () => checkDone(),
      });

    this.api
      .get<ApiResponse<VehicleAnalytics>>('/analytics/vehicles')
      .subscribe({
        next: (res) => {
          if (res.data) {
            this.buildVehicleChart(res.data);
          }
          checkDone();
        },
        error: () => checkDone(),
      });

    this.api
      .get<ApiResponse<DriverPerformance[]>>('/analytics/drivers')
      .subscribe({
        next: (res) => {
          if (res.data) {
            this.buildDriverChart(res.data);
          }
          checkDone();
        },
        error: () => checkDone(),
      });
  }

  private buildTripChart(data: TripAnalytics): void {
    this.tripChartData = {
      labels: ['Pending', 'In Progress', 'Completed', 'Cancelled'],
      datasets: [
        {
          data: [data.pending, data.in_progress, data.completed, data.cancelled],
          backgroundColor: ['#42a5f5', '#66bb6a', '#ab47bc', '#ef5350'],
        },
      ],
    };
  }

  private buildVehicleChart(data: VehicleAnalytics): void {
    this.vehicleChartData = {
      labels: ['Idle', 'On Trip', 'Maintenance'],
      datasets: [
        {
          data: [data.idle, data.on_trip, data.maintenance],
          backgroundColor: ['#78909c', '#66bb6a', '#ffa726'],
        },
      ],
    };
  }

  private buildDriverChart(drivers: readonly DriverPerformance[]): void {
    this.driverChartData = {
      labels: drivers.map((d) => d.name),
      datasets: [
        {
          data: drivers.map((d) => d.completedTrips),
          backgroundColor: '#42a5f5',
        },
      ],
    };
  }
}
