import { Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { DriverDashboardService } from '../services/driver-dashboard.service';
import { Trip, PaginationMeta } from '../../../core/models/api.models';

@Component({
  selector: 'app-trip-history',
  templateUrl: './trip-history.component.html',
  styleUrls: ['./trip-history.component.scss'],
})
export class TripHistoryComponent implements OnInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  trips: readonly Trip[] = [];
  displayedColumns: readonly string[] = [
    'tripNumber',
    'origin',
    'destination',
    'distance',
    'duration',
    'status',
    'date',
  ];
  loading = true;
  totalRecords = 0;
  pageSize = 10;
  currentPage = 1;

  constructor(private readonly driverService: DriverDashboardService) {}

  ngOnInit(): void {
    this.loadHistory();
  }

  loadHistory(): void {
    this.loading = true;
    this.driverService
      .getTripHistory(this.currentPage, this.pageSize)
      .subscribe({
        next: (res) => {
          this.trips = res.data;
          this.totalRecords = res.meta.total;
          this.loading = false;
        },
        error: () => {
          this.loading = false;
        },
      });
  }

  onPageChange(event: PageEvent): void {
    this.currentPage = event.pageIndex + 1;
    this.pageSize = event.pageSize;
    this.loadHistory();
  }

  getDuration(trip: Trip): string {
    if (!trip.startTime || !trip.endTime) return '-';
    const start = new Date(trip.startTime).getTime();
    const end = new Date(trip.endTime).getTime();
    const diffMinutes = Math.round((end - start) / 60000);
    if (diffMinutes < 60) return `${diffMinutes}m`;
    const hours = Math.floor(diffMinutes / 60);
    const mins = diffMinutes % 60;
    return `${hours}h ${mins}m`;
  }
}
