import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../../core/services/api.service';
import {
  ApiResponse,
  PaginatedResponse,
  Trip,
  User,
} from '../../../core/models/api.models';

@Injectable({ providedIn: 'root' })
export class DriverDashboardService {
  constructor(private readonly api: ApiService) {}

  getMyTrips(): Observable<ApiResponse<Trip[]>> {
    return this.api.get<ApiResponse<Trip[]>>('/drivers/me/trips');
  }

  getTripById(id: string): Observable<ApiResponse<Trip>> {
    return this.api.get<ApiResponse<Trip>>(`/trips/${id}`);
  }

  updateAvailability(available: boolean): Observable<ApiResponse<User>> {
    return this.api.patch<ApiResponse<User>>('/drivers/me/availability', {
      available,
    });
  }

  startTrip(tripId: string): Observable<ApiResponse<Trip>> {
    return this.api.patch<ApiResponse<Trip>>(`/trips/${tripId}/start`, {});
  }

  markCheckpoint(tripId: string): Observable<ApiResponse<Trip>> {
    return this.api.patch<ApiResponse<Trip>>(
      `/trips/${tripId}/checkpoint`,
      {}
    );
  }

  completeTrip(tripId: string): Observable<ApiResponse<Trip>> {
    return this.api.patch<ApiResponse<Trip>>(`/trips/${tripId}/complete`, {});
  }

  getTripHistory(
    page: number,
    limit: number
  ): Observable<PaginatedResponse<Trip>> {
    return this.api.get<PaginatedResponse<Trip>>('/drivers/me/history', {
      page,
      limit,
    });
  }
}
