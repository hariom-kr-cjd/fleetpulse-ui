import { Injectable, OnDestroy } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, Subscription, timer, switchMap, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Notification, PaginatedResponse, ApiResponse } from '../models/api.models';

@Injectable({ providedIn: 'root' })
export class NotificationService implements OnDestroy {
  private readonly baseUrl = environment.notificationUrl;
  private unreadCountSubject = new BehaviorSubject<number>(0);
  private pollSub: Subscription | null = null;

  readonly unreadCount$ = this.unreadCountSubject.asObservable();

  constructor(private readonly http: HttpClient) {}

  startPolling(): void {
    this.stopPolling();
    this.pollSub = timer(0, 30_000)
      .pipe(switchMap(() => this.fetchUnreadCount()))
      .subscribe();
  }

  stopPolling(): void {
    this.pollSub?.unsubscribe();
    this.pollSub = null;
  }

  getNotifications(
    page = 1,
    limit = 20
  ): Observable<PaginatedResponse<Notification>> {
    return this.http.get<PaginatedResponse<Notification>>(
      `${this.baseUrl}/notifications`,
      { params: { page: String(page), limit: String(limit) } }
    );
  }

  markAsRead(id: string): Observable<ApiResponse<Notification>> {
    return this.http
      .patch<ApiResponse<Notification>>(
        `${this.baseUrl}/notifications/${id}/read`,
        {}
      )
      .pipe(tap(() => this.decrementUnread()));
  }

  markAllAsRead(): Observable<ApiResponse<void>> {
    return this.http
      .patch<ApiResponse<void>>(
        `${this.baseUrl}/notifications/read-all`,
        {}
      )
      .pipe(tap(() => this.unreadCountSubject.next(0)));
  }

  private fetchUnreadCount(): Observable<ApiResponse<{ count: number }>> {
    return this.http
      .get<ApiResponse<{ count: number }>>(
        `${this.baseUrl}/notifications/unread-count`
      )
      .pipe(
        tap((res) => {
          if (res.data) {
            this.unreadCountSubject.next(res.data.count);
          }
        })
      );
  }

  private decrementUnread(): void {
    const current = this.unreadCountSubject.value;
    if (current > 0) {
      this.unreadCountSubject.next(current - 1);
    }
  }

  ngOnDestroy(): void {
    this.stopPolling();
  }
}
