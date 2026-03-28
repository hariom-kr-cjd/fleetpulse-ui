import { Component, OnInit } from '@angular/core';
import { PageEvent } from '@angular/material/paginator';
import { MatDialog } from '@angular/material/dialog';
import { FleetService } from '../services/fleet.service';
import { Vehicle, PaginationMeta } from '../../../core/models/api.models';
import { VehicleFormDialogComponent } from './vehicle-form-dialog.component';

@Component({
  selector: 'app-vehicle-list',
  templateUrl: './vehicle-list.component.html',
  styleUrls: ['./vehicle-list.component.scss'],
})
export class VehicleListComponent implements OnInit {
  vehicles: Vehicle[] = [];
  displayedColumns = [
    'registrationNumber',
    'type',
    'makeModel',
    'status',
    'mileage',
    'actions',
  ];
  loading = true;
  meta: PaginationMeta = { total: 0, page: 1, limit: 10, pages: 0 };

  constructor(
    private readonly fleetService: FleetService,
    private readonly dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.loadVehicles();
  }

  onPageChange(event: PageEvent): void {
    this.meta = { ...this.meta, page: event.pageIndex + 1, limit: event.pageSize };
    this.loadVehicles();
  }

  openAddDialog(): void {
    const dialogRef = this.dialog.open(VehicleFormDialogComponent, {
      width: '520px',
      panelClass: 'dark-dialog',
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadVehicles();
      }
    });
  }

  openEditDialog(vehicle: Vehicle): void {
    const dialogRef = this.dialog.open(VehicleFormDialogComponent, {
      width: '520px',
      panelClass: 'dark-dialog',
      data: vehicle,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadVehicles();
      }
    });
  }

  private loadVehicles(): void {
    this.loading = true;
    this.fleetService
      .getVehicles({ page: this.meta.page, limit: this.meta.limit })
      .subscribe({
        next: (res) => {
          if (res.success) {
            this.vehicles = res.data;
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
