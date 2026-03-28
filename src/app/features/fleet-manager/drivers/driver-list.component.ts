import { Component, OnInit } from '@angular/core';
import { PageEvent } from '@angular/material/paginator';
import { FleetService } from '../services/fleet.service';
import { User, PaginationMeta } from '../../../core/models/api.models';

@Component({
  selector: 'app-driver-list',
  templateUrl: './driver-list.component.html',
  styleUrls: ['./driver-list.component.scss'],
})
export class DriverListComponent implements OnInit {
  drivers: User[] = [];
  displayedColumns = ['name', 'phone', 'role', 'status', 'actions'];
  loading = true;
  meta: PaginationMeta = { total: 0, page: 1, limit: 10, pages: 0 };

  constructor(private readonly fleetService: FleetService) {}

  ngOnInit(): void {
    this.loadDrivers();
  }

  onPageChange(event: PageEvent): void {
    this.meta = { ...this.meta, page: event.pageIndex + 1, limit: event.pageSize };
    this.loadDrivers();
  }

  private loadDrivers(): void {
    this.loading = true;
    this.fleetService
      .getDrivers({ page: this.meta.page, limit: this.meta.limit })
      .subscribe({
        next: (res) => {
          if (res.success) {
            this.drivers = res.data;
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
