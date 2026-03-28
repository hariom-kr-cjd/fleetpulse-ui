import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FleetService } from '../services/fleet.service';
import { Vehicle } from '../../../core/models/api.models';

@Component({
  selector: 'app-vehicle-form-dialog',
  template: `
    <h2 mat-dialog-title>{{ isEdit ? 'Edit Vehicle' : 'Add Vehicle' }}</h2>
    <mat-dialog-content>
      <form [formGroup]="form" class="vehicle-form">
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Registration Number</mat-label>
          <input matInput formControlName="registrationNumber" />
          <mat-error>Registration number is required</mat-error>
        </mat-form-field>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Type</mat-label>
          <mat-select formControlName="type">
            <mat-option value="sedan">Sedan</mat-option>
            <mat-option value="suv">SUV</mat-option>
            <mat-option value="van">Van</mat-option>
            <mat-option value="truck">Truck</mat-option>
            <mat-option value="bus">Bus</mat-option>
          </mat-select>
          <mat-error>Type is required</mat-error>
        </mat-form-field>

        <div class="row">
          <mat-form-field appearance="outline">
            <mat-label>Make</mat-label>
            <input matInput formControlName="make" />
            <mat-error>Make is required</mat-error>
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>Model</mat-label>
            <input matInput formControlName="model" />
            <mat-error>Model is required</mat-error>
          </mat-form-field>
        </div>

        <div class="row">
          <mat-form-field appearance="outline">
            <mat-label>Year</mat-label>
            <input matInput type="number" formControlName="year" />
            <mat-error>Valid year is required</mat-error>
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>Fuel Type</mat-label>
            <input matInput formControlName="fuelType" />
            <mat-error>Fuel type is required</mat-error>
          </mat-form-field>
        </div>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Mileage (km)</mat-label>
          <input matInput type="number" formControlName="mileage" />
          <mat-error>Mileage is required</mat-error>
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
        {{ saving ? 'Saving...' : (isEdit ? 'Update' : 'Add Vehicle') }}
      </button>
    </mat-dialog-actions>
  `,
  styles: [
    `
      .vehicle-form {
        display: flex;
        flex-direction: column;
        min-width: 420px;
      }
      .full-width {
        width: 100%;
      }
      .row {
        display: flex;
        gap: 16px;
      }
      .row mat-form-field {
        flex: 1;
      }
    `,
  ],
})
export class VehicleFormDialogComponent implements OnInit {
  form: FormGroup;
  isEdit = false;
  saving = false;

  constructor(
    private readonly fb: FormBuilder,
    private readonly dialogRef: MatDialogRef<VehicleFormDialogComponent>,
    private readonly fleetService: FleetService,
    @Inject(MAT_DIALOG_DATA) public data: Vehicle | null
  ) {
    this.isEdit = !!data;
    this.form = this.fb.group({
      registrationNumber: ['', Validators.required],
      type: ['', Validators.required],
      make: ['', Validators.required],
      model: ['', Validators.required],
      year: [new Date().getFullYear(), [Validators.required, Validators.min(1900)]],
      fuelType: ['', Validators.required],
      mileage: [0, [Validators.required, Validators.min(0)]],
    });
  }

  ngOnInit(): void {
    if (this.data) {
      this.form.patchValue({
        registrationNumber: this.data.registrationNumber,
        type: this.data.type,
        make: this.data.make,
        model: this.data.model,
        year: this.data.year,
        fuelType: this.data.fuelType,
        mileage: this.data.mileage,
      });
    }
  }

  onSave(): void {
    if (this.form.invalid) {
      return;
    }
    this.saving = true;
    const payload = this.form.getRawValue();

    const request$ = this.isEdit
      ? this.fleetService.updateVehicle(this.data!._id, payload)
      : this.fleetService.createVehicle(payload);

    request$.subscribe({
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
