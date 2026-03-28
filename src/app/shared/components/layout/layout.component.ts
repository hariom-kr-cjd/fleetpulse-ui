import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from '../../../core/auth/auth.service';
import { NotificationService } from '../../../core/services/notification.service';
import { UserRole } from '../../../core/models/api.models';

interface NavItem {
  icon: string;
  label: string;
  route: string;
}

@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss'],
})
export class LayoutComponent implements OnInit, OnDestroy {
  unreadCount$: Observable<number>;
  userName = '';
  navItems: NavItem[] = [];

  constructor(
    private readonly auth: AuthService,
    private readonly notifications: NotificationService,
    private readonly router: Router
  ) {
    this.unreadCount$ = this.notifications.unreadCount$;
  }

  ngOnInit(): void {
    this.notifications.startPolling();
    this.auth.currentUser$.subscribe((user) => {
      this.userName = user?.name ?? '';
    });
    this.navItems = this.getNavItems();
  }

  ngOnDestroy(): void {
    this.notifications.stopPolling();
  }

  logout(): void {
    this.auth.logout();
  }

  private getNavItems(): NavItem[] {
    const role = this.auth.getRole();
    const items: NavItem[] = [];

    switch (role) {
      case 'admin':
        items.push(
          { icon: 'dashboard', label: 'Dashboard', route: '/admin' },
          { icon: 'people', label: 'Users', route: '/admin/users' },
          { icon: 'history', label: 'Audit Log', route: '/admin/audit-log' },
          { icon: 'bar_chart', label: 'Analytics', route: '/analytics' }
        );
        break;
      case 'fleet_manager':
        items.push(
          { icon: 'dashboard', label: 'Dashboard', route: '/fleet' },
          { icon: 'directions_car', label: 'Trips', route: '/fleet/trips' },
          { icon: 'person', label: 'Drivers', route: '/fleet/drivers' },
          { icon: 'local_shipping', label: 'Vehicles', route: '/fleet/vehicles' },
          { icon: 'bar_chart', label: 'Analytics', route: '/analytics' }
        );
        break;
      case 'driver':
        items.push(
          { icon: 'directions_car', label: 'My Trips', route: '/driver' },
          { icon: 'history', label: 'Trip History', route: '/driver/history' }
        );
        break;
    }

    items.push(
      { icon: 'notifications', label: 'Notifications', route: '/notifications' },
      { icon: 'account_circle', label: 'Profile', route: '/profile' }
    );

    return items;
  }
}
