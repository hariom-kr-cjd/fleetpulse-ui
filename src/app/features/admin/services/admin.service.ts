import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {
  ApiResponse,
  AuditLog,
  DashboardStats,
  PaginatedResponse,
  User,
  Vehicle,
} from '../../../core/models/api.models';
import { ApiService } from '../../../core/services/api.service';

@Injectable({ providedIn: 'root' })
export class AdminService {
  constructor(private readonly api: ApiService) {}

  getDashboardStats(): Observable<ApiResponse<DashboardStats>> {
    return this.api.get<ApiResponse<DashboardStats>>('/dashboard/stats');
  }

  getFleetMap(): Observable<ApiResponse<Vehicle[]>> {
    return this.api.get<ApiResponse<Vehicle[]>>('/dashboard/fleet-map');
  }

  getUsers(params: {
    page: number;
    limit: number;
    search?: string;
    role?: string;
  }): Observable<PaginatedResponse<User>> {
    const queryParams: Record<string, string | number> = {
      page: params.page,
      limit: params.limit,
    };
    if (params.search) {
      queryParams['search'] = params.search;
    }
    if (params.role) {
      queryParams['role'] = params.role;
    }
    return this.api.get<PaginatedResponse<User>>('/users', queryParams);
  }

  getUser(id: string): Observable<ApiResponse<User>> {
    return this.api.get<ApiResponse<User>>(`/users/${id}`);
  }

  updateUser(id: string, data: Partial<User>): Observable<ApiResponse<User>> {
    return this.api.put<ApiResponse<User>>(`/users/${id}`, data);
  }

  deleteUser(id: string): Observable<ApiResponse<User>> {
    return this.api.delete<ApiResponse<User>>(`/users/${id}`);
  }

  getAuditLogs(params: {
    page: number;
    limit: number;
  }): Observable<PaginatedResponse<AuditLog>> {
    return this.api.get<PaginatedResponse<AuditLog>>('/audit-logs', {
      page: params.page,
      limit: params.limit,
    });
  }
}
