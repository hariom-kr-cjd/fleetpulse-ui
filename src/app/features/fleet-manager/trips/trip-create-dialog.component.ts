import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { FleetService } from '../services/fleet.service';
import { User, Vehicle } from '../../../core/models/api.models';

@Component({
  selector: 'app-trip-create-dialog',
  template: `
    <h2 mat-dialog-title>Create Trip</h2>
    <mat-dialog-content>
      <form [formGroup]="form" class="trip-form">
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Driver</mat-label>
          <mat-select formControlName="driver">
            <mat-option *ngFor="let d of availableDrivers" [value]="d._id">
              {{ d.name }}
            </mat-option>
          </mat-select>
          <mat-error *ngIf="form.get('driver')?.hasError('required')">Driver is required</mat-error>
        </mat-form-field>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Vehicle</mat-label>
          <mat-select formControlName="vehicle">
            <mat-option *ngFor="let v of idleVehicles" [value]="v._id">
              {{ v.registrationNumber }} - {{ v.make }} {{ v.model }}
            </mat-option>
          </mat-select>
          <mat-error *ngIf="form.get('vehicle')?.hasError('required')">Vehicle is required</mat-error>
        </mat-form-field>

        <h3 class="section-title">Origin</h3>
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Origin Address</mat-label>
          <input matInput formControlName="originAddress" />
          <mat-error>Address is required</mat-error>
        </mat-form-field>
        <div class="coord-row">
          <mat-form-field appearance="outline">
            <mat-label>Latitude</mat-label>
            <input matInput type="number" formControlName="originLat" />
          </mat-form-field>
          <mat-form-field appearance="outline">
            <mat-label>Longitude</mat-label>
            <input matInput type="number" formControlName="originLng" />
          </mat-form-field>
        </div>

        <h3 class="section-title">Destination</h3>
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Destination Address</mat-label>
          <input matInput formControlName="destAddress" />
          <mat-error>Address is required</mat-error>
        </mat-form-field>
        <div class="coord-row">
          <mat-form-field appearance="outline">
            <mat-label>Latitude</mat-label>
            <input matInput type="number" formControlName="destLat" />
          </mat-form-field>
          <mat-form-field appearance="outline">
            <mat-label>Longitude</mat-label>
            <input matInput type="number" formControlName="destLng" />
          </mat-form-field>
        </div>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Notes</mat-label>
          <textarea matInput formControlName="notes" rows="3"></textarea>
        </mat-form-field>
      </form>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Cancel</button>
      <button
        mat-raised-button
        color="primary"
        [disabled]="form.invalid || saving"
        (click)="onSave()">
        {{ saving ? 'Creating...' : 'Create Trip' }}
      </button>
    </mat-dialog-actions>
  `,
  styles: [
    `
      .trip-form {
        display: flex;
        flex-direction: column;
        min-width: 480px;
      }
      .full-width {
        width: 100%;
      }
      .coord-row {
        display: flex;
        gap: 16px;
      }
      .coord-row mat-form-field {
        flex: 1;
      }
      .section-title {
        color: #9e9eb8;
        font-size: 14px;
        font-weight: 500;
        margin: 8px 0 4px;
      }
    `,
  ],
})
export class TripCreateDialogComponent implements OnInit {
  form: FormGroup;
  availableDrivers: User[] = [];
  idleVehicles: Vehicle[] = [];
  saving = false;

  constructor(
    private readonly fb: FormBuilder,
    private readonly dialogRef: MatDialogRef<TripCreateDialogComponent>,
    private readonly fleetService: FleetService
  ) {
    this.form = this.fb.group({
      driver: ['', Validators.required],
      vehicle: ['', Validators.required],
      originAddress: ['', Validators.required],
      originLat: [null, Validators.required],
      originLng: [null, Validators.required],
      destAddress: ['', Validators.required],
      destLat: [null, Validators.required],
      destLng: [null, Validators.required],
      notes: [''],
    });
  }

  ngOnInit(): void {
    this.fleetService.getAvailableDrivers().subscribe({
      next: (res) => {
        if (res.success && res.data) {
          this.availableDrivers = res.data;
        }
      },
    });

    this.fleetService.getVehicles({ page: 1, limit: 100 }).subscribe({
      next: (res) => {
        if (res.success) {
          this.idleVehicles = res.data.filter((v) => v.status === 'idle');
        }
      },
    });
  }

  onSave(): void {
    if (this.form.invalid) {
      return;
    }
    this.saving = true;
    const val = this.form.getRawValue();

    const payload = {
      driver: val.driver,
      vehicle: val.vehicle,
      origin: {
        address: val.originAddress,
        lat: val.originLat,
        lng: val.originLng,
      },
      destination: {
        address: val.destAddress,
        lat: val.destLat,
        lng: val.destLng,
      },
      notes: val.notes || undefined,
    };

    this.fleetService.createTrip(payload).subscribe({
      next: (res) => {
        this.saving = false;
        if (res.success) {
          this.dialogRef.close(res.data);
        }
      },
      error: () => {
        this.saving = false;
      },
    });
  }
}
