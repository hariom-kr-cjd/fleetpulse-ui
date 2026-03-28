import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, Router, UrlTree } from '@angular/router';
import { AuthService } from '../auth/auth.service';
import { UserRole } from '../models/api.models';

@Injectable({ providedIn: 'root' })
export class RoleGuard implements CanActivate {
  constructor(
    private readonly auth: AuthService,
    private readonly router: Router
  ) {}

  canActivate(route: ActivatedRouteSnapshot): boolean | UrlTree {
    const allowedRoles: UserRole[] = route.data['roles'] ?? [];
    const userRole = this.auth.getRole();

    if (userRole && allowedRoles.includes(userRole)) {
      return true;
    }

    return this.router.createUrlTree([this.auth.getRoleDashboardRoute()]);
  }
}
