import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, tap, catchError, of } from 'rxjs';
import { environment } from '../../../environments/environment';
import { LoginRequest, LoginResponse, RegisterRequest, User, UserRole, ApiResponse } from '../models/api.models';

interface TokenPayload {
  userId: string;
  role: UserRole;
  exp: number;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private accessToken: string | null = null;
  private currentUserSubject = new BehaviorSubject<User | null>(null);

  readonly currentUser$ = this.currentUserSubject.asObservable();

  constructor(
    private readonly http: HttpClient,
    private readonly router: Router
  ) {}

  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http
      .post<LoginResponse>(`${environment.apiUrl}/auth/login`, credentials, {
        withCredentials: true,
      })
      .pipe(
        tap((res) => {
          this.accessToken = res.data.accessToken;
          this.currentUserSubject.next(res.data.user);
        })
      );
  }

  register(data: RegisterRequest): Observable<ApiResponse<User>> {
    return this.http.post<ApiResponse<User>>(
      `${environment.apiUrl}/auth/register`,
      data
    );
  }

  logout(): void {
    this.http
      .post(`${environment.apiUrl}/auth/logout`, {}, { withCredentials: true })
      .subscribe();
    this.accessToken = null;
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']);
  }

  refreshToken(): Observable<LoginResponse | null> {
    return this.http
      .post<LoginResponse>(
        `${environment.apiUrl}/auth/refresh`,
        {},
        { withCredentials: true }
      )
      .pipe(
        tap((res) => {
          this.accessToken = res.data.accessToken;
          this.currentUserSubject.next(res.data.user);
        }),
        catchError(() => {
          this.logout();
          return of(null);
        })
      );
  }

  getToken(): string | null {
    return this.accessToken;
  }

  isAuthenticated(): boolean {
    if (!this.accessToken) return false;
    const payload = this.decodeToken();
    if (!payload) return false;
    return payload.exp * 1000 > Date.now();
  }

  getRole(): UserRole | null {
    const payload = this.decodeToken();
    return payload?.role ?? null;
  }

  getUserId(): string | null {
    const payload = this.decodeToken();
    return payload?.userId ?? null;
  }

  getRoleDashboardRoute(): string {
    const role = this.getRole();
    switch (role) {
      case 'admin':
        return '/admin';
      case 'fleet_manager':
        return '/fleet';
      case 'driver':
        return '/driver';
      default:
        return '/login';
    }
  }

  private decodeToken(): TokenPayload | null {
    if (!this.accessToken) return null;
    try {
      const payload = this.accessToken.split('.')[1];
      return JSON.parse(atob(payload));
    } catch {
      return null;
    }
  }
}
