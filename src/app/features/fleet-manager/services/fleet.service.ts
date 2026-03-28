import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../../core/services/api.service';
import {
  ApiResponse,
  PaginatedResponse,
  DashboardStats,
  Trip,
  Vehicle,
  User,
} from '../../../core/models/api.models';

@Injectable()
export class FleetService {
  constructor(private readonly api: ApiService) {}

  getDashboardStats(): Observable<ApiResponse<DashboardStats>> {
    return this.api.get<ApiResponse<DashboardStats>>('/dashboard/stats');
  }

  getFleetMap(): Observable<ApiResponse<Vehicle[]>> {
    return this.api.get<ApiResponse<Vehicle[]>>('/dashboard/fleet-map');
  }

  getTrips(params: {
    page: number;
    limit: number;
    status?: string;
  }): Observable<PaginatedResponse<Trip>> {
    const query: Record<string, string | number> = {
      page: params.page,
      limit: params.limit,
    };
    if (params.status) {
      query['status'] = params.status;
    }
    return this.api.get<PaginatedResponse<Trip>>('/trips', query);
  }

  getTripById(id: string): Observable<ApiResponse<Trip>> {
    return this.api.get<ApiResponse<Trip>>(`/trips/${id}`);
  }

  createTrip(trip: Partial<Trip>): Observable<ApiResponse<Trip>> {
    return this.api.post<ApiResponse<Trip>>('/trips', trip);
  }

  assignTrip(
    tripId: string,
    body: { driverId: string; vehicleId: string }
  ): Observable<ApiResponse<Trip>> {
    return this.api.patch<ApiResponse<Trip>>(`/trips/${tripId}/assign`, body);
  }

  cancelTrip(tripId: string): Observable<ApiResponse<Trip>> {
    return this.api.patch<ApiResponse<Trip>>(`/trips/${tripId}/cancel`, {});
  }

  getAvailableDrivers(): Observable<ApiResponse<User[]>> {
    return this.api.get<ApiResponse<User[]>>('/drivers/available');
  }

  getDrivers(params: {
    page: number;
    limit: number;
  }): Observable<PaginatedResponse<User>> {
    return this.api.get<PaginatedResponse<User>>('/drivers', {
      page: params.page,
      limit: params.limit,
    });
  }

  getVehicles(params: {
    page: number;
    limit: number;
  }): Observable<PaginatedResponse<Vehicle>> {
    return this.api.get<PaginatedResponse<Vehicle>>('/vehicles', {
      page: params.page,
      limit: params.limit,
    });
  }

  getVehicleById(id: string): Observable<ApiResponse<Vehicle>> {
    return this.api.get<ApiResponse<Vehicle>>(`/vehicles/${id}`);
  }

  createVehicle(vehicle: Partial<Vehicle>): Observable<ApiResponse<Vehicle>> {
    return this.api.post<ApiResponse<Vehicle>>('/vehicles', vehicle);
  }

  updateVehicle(
    id: string,
    vehicle: Partial<Vehicle>
  ): Observable<ApiResponse<Vehicle>> {
    return this.api.put<ApiResponse<Vehicle>>(`/vehicles/${id}`, vehicle);
  }
}
