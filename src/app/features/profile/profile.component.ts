import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../../core/auth/auth.service';
import { ApiService } from '../../core/services/api.service';
import { User, ApiResponse } from '../../core/models/api.models';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss'],
})
export class ProfileComponent implements OnInit {
  profileForm!: FormGroup;
  user: User | null = null;
  loading = true;
  saving = false;

  constructor(
    private readonly fb: FormBuilder,
    private readonly auth: AuthService,
    private readonly api: ApiService,
    private readonly snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.profileForm = this.fb.group({
      name: ['', Validators.required],
      phone: ['', Validators.required],
      password: [''],
    });

    this.auth.currentUser$.subscribe((user) => {
      if (user) {
        this.user = user;
        this.profileForm.patchValue({
          name: user.name,
          phone: user.phone,
        });
        this.loading = false;
      } else {
        this.loadUser();
      }
    });
  }

  private loadUser(): void {
    this.api.get<ApiResponse<User>>('/users/me').subscribe({
      next: (res) => {
        this.user = res.data ?? null;
        if (this.user) {
          this.profileForm.patchValue({
            name: this.user.name,
            phone: this.user.phone,
          });
        }
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      },
    });
  }

  onSubmit(): void {
    if (this.profileForm.invalid || this.saving) return;

    this.saving = true;
    const { name, phone, password } = this.profileForm.value;
    const payload: Record<string, string> = { name, phone };
    if (password) {
      payload['password'] = password;
    }

    this.api.put<ApiResponse<User>>('/users/me', payload).subscribe({
      next: (res) => {
        this.saving = false;
        if (res.data) {
          this.user = res.data;
        }
        this.profileForm.patchValue({ password: '' });
        this.snackBar.open('Profile updated successfully', 'Close', {
          duration: 3000,
        });
      },
      error: () => {
        this.saving = false;
        this.snackBar.open('Failed to update profile', 'Close', {
          duration: 3000,
        });
      },
    });
  }
}
