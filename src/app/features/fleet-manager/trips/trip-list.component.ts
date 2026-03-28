import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatDialog } from '@angular/material/dialog';
import { FleetService } from '../services/fleet.service';
import { Trip, PaginationMeta } from '../../../core/models/api.models';
import { TripCreateDialogComponent } from './trip-create-dialog.component';

@Component({
  selector: 'app-trip-list',
  templateUrl: './trip-list.component.html',
  styleUrls: ['./trip-list.component.scss'],
})
export class TripListComponent implements OnInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  trips: Trip[] = [];
  displayedColumns = [
    'tripNumber',
    'origin',
    'destination',
    'driver',
    'status',
    'actions',
  ];
  loading = true;
  meta: PaginationMeta = { total: 0, page: 1, limit: 10, pages: 0 };

  statusTabs = ['all', 'pending', 'in_progress', 'completed', 'cancelled'];
  selectedStatus = 'all';

  constructor(
    private readonly fleetService: FleetService,
    private readonly router: Router,
    private readonly dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.loadTrips();
  }

  onTabChange(index: number): void {
    this.selectedStatus = this.statusTabs[index];
    this.meta = { ...this.meta, page: 1 };
    this.loadTrips();
  }

  onPageChange(event: PageEvent): void {
    this.meta = { ...this.meta, page: event.pageIndex + 1, limit: event.pageSize };
    this.loadTrips();
  }

  openCreateDialog(): void {
    const dialogRef = this.dialog.open(TripCreateDialogComponent, {
      width: '600px',
      panelClass: 'dark-dialog',
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadTrips();
      }
    });
  }

  navigateToDetail(trip: Trip): void {
    this.router.navigate(['/fleet-manager/trips', trip._id]);
  }

  getDriverName(trip: Trip): string {
    if (typeof trip.driver === 'object' && trip.driver !== null) {
      return trip.driver.name;
    }
    return 'Unassigned';
  }

  private loadTrips(): void {
    this.loading = true;
    const params: { page: number; limit: number; status?: string } = {
      page: this.meta.page,
      limit: this.meta.limit,
    };
    if (this.selectedStatus !== 'all') {
      params.status = this.selectedStatus;
    }

    this.fleetService.getTrips(params).subscribe({
      next: (res) => {
        if (res.success) {
          this.trips = res.data;
          this.meta = res.meta;
        }
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      },
    });
  }
}
