export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  meta?: PaginationMeta;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  pages: number;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  meta: PaginationMeta;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  phone: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  data: {
    accessToken: string;
    user: User;
  };
}

export type UserRole = 'admin' | 'fleet_manager' | 'driver';

export interface User {
  _id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Vehicle {
  _id: string;
  registrationNumber: string;
  type: 'sedan' | 'suv' | 'van' | 'truck' | 'bus';
  make: string;
  model: string;
  year: number;
  status: 'idle' | 'on_trip' | 'maintenance';
  currentLocation?: { lat: number; lng: number };
  mileage: number;
  fuelType: string;
  assignedDriver?: string;
  maintenanceHistory: MaintenanceRecord[];
  createdAt: string;
  updatedAt: string;
}

export interface MaintenanceRecord {
  date: string;
  type: string;
  description: string;
  cost: number;
  mileageAtService: number;
}

export type TripStatus = 'pending' | 'in_progress' | 'completed' | 'cancelled';

export interface Trip {
  _id: string;
  tripNumber: string;
  driver: string | User;
  vehicle: string | Vehicle;
  origin: TripLocation;
  destination: TripLocation;
  checkpoints: Checkpoint[];
  status: TripStatus;
  startTime?: string;
  endTime?: string;
  distance?: number;
  notes?: string;
  timeline: TimelineEntry[];
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface TripLocation {
  address: string;
  lat: number;
  lng: number;
}

export interface Checkpoint {
  address: string;
  lat: number;
  lng: number;
  reachedAt?: string;
}

export interface TimelineEntry {
  action: string;
  timestamp: string;
  note?: string;
}

export interface DashboardStats {
  totalTrips: number;
  activeDrivers: number;
  vehiclesInUse: number;
  avgTripDuration: number;
}

export interface Notification {
  _id: string;
  userId: string;
  type: string;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export interface AuditLog {
  _id: string;
  action: string;
  userId: string | User;
  resource: string;
  resourceId: string;
  details?: Record<string, unknown>;
  createdAt: string;
}
