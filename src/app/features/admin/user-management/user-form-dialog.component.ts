import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { User, UserRole } from '../../../core/models/api.models';
import { AdminService } from '../services/admin.service';

@Component({
  selector: 'app-user-form-dialog',
  template: `
    <h2 mat-dialog-title>Edit User</h2>
    <form [formGroup]="form" (ngSubmit)="onSave()">
      <mat-dialog-content class="dialog-content">
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Name</mat-label>
          <input matInput formControlName="name" />
        </mat-form-field>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Email</mat-label>
          <input matInput formControlName="email" type="email" />
        </mat-form-field>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Phone</mat-label>
          <input matInput formControlName="phone" />
        </mat-form-field>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Role</mat-label>
          <mat-select formControlName="role">
            <mat-option *ngFor="let role of roles" [value]="role">
              {{ role | titlecase }}
            </mat-option>
          </mat-select>
        </mat-form-field>
      </mat-dialog-content>

      <mat-dialog-actions align="end">
        <button mat-button type="button" (click)="dialogRef.close()">Cancel</button>
        <button
          mat-raised-button
          color="primary"
          type="submit"
          [disabled]="form.invalid || saving"
        >
          {{ saving ? 'Saving...' : 'Save' }}
        </button>
      </mat-dialog-actions>
    </form>
  `,
  styles: [
    `
      .dialog-content {
        display: flex;
        flex-direction: column;
        gap: 4px;
        min-width: 360px;
      }
      .full-width {
        width: 100%;
      }
    `,
  ],
})
export class UserFormDialogComponent implements OnInit {
  form!: FormGroup;
  saving = false;
  roles: readonly UserRole[] = ['admin', 'fleet_manager', 'driver'];

  constructor(
    public dialogRef: MatDialogRef<UserFormDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: User,
    private readonly fb: FormBuilder,
    private readonly adminService: AdminService
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      name: [this.data.name, [Validators.required]],
      email: [this.data.email, [Validators.required, Validators.email]],
      phone: [this.data.phone, [Validators.required]],
      role: [this.data.role, [Validators.required]],
    });
  }

  onSave(): void {
    if (this.form.invalid) {
      return;
    }

    this.saving = true;
    this.adminService.updateUser(this.data._id, this.form.value).subscribe({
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
