import { Component, OnInit } from '@angular/core';
import { NotificationService } from '../../core/services/notification.service';
import { Notification, PaginationMeta } from '../../core/models/api.models';

@Component({
  selector: 'app-notification-list',
  templateUrl: './notification-list.component.html',
  styleUrls: ['./notification-list.component.scss'],
})
export class NotificationListComponent implements OnInit {
  notifications: readonly Notification[] = [];
  loading = true;
  currentPage = 1;
  pageSize = 20;
  totalRecords = 0;

  constructor(private readonly notificationService: NotificationService) {}

  ngOnInit(): void {
    this.loadNotifications();
  }

  loadNotifications(): void {
    this.loading = true;
    this.notificationService
      .getNotifications(this.currentPage, this.pageSize)
      .subscribe({
        next: (res) => {
          this.notifications = res.data;
          this.totalRecords = res.meta.total;
          this.loading = false;
        },
        error: () => {
          this.loading = false;
        },
      });
  }

  markAsRead(notification: Notification): void {
    if (notification.isRead) return;
    this.notificationService.markAsRead(notification._id).subscribe({
      next: () => {
        this.notifications = this.notifications.map((n) =>
          n._id === notification._id ? { ...n, isRead: true } : n
        );
      },
    });
  }

  markAllAsRead(): void {
    this.notificationService.markAllAsRead().subscribe({
      next: () => {
        this.notifications = this.notifications.map((n) => ({
          ...n,
          isRead: true,
        }));
      },
    });
  }

  loadMore(): void {
    this.currentPage++;
    this.notificationService
      .getNotifications(this.currentPage, this.pageSize)
      .subscribe({
        next: (res) => {
          this.notifications = [...this.notifications, ...res.data];
        },
      });
  }

  get hasMore(): boolean {
    return this.notifications.length < this.totalRecords;
  }
}
