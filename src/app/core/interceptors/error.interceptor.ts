import { Injectable } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpErrorResponse,
} from '@angular/common/http';
import { Observable, throwError, switchMap, catchError } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../auth/auth.service';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
  private isRefreshing = false;

  constructor(
    private readonly auth: AuthService,
    private readonly snackBar: MatSnackBar
  ) {}

  intercept(
    req: HttpRequest<unknown>,
    next: HttpHandler
  ): Observable<HttpEvent<unknown>> {
    return next.handle(req).pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.status === 401 && !req.url.includes('/auth/')) {
          return this.handle401(req, next);
        }

        const message =
          error.error?.error || error.message || 'An unexpected error occurred';
        this.snackBar.open(message, 'Dismiss', { duration: 5000 });
        return throwError(() => error);
      })
    );
  }

  private handle401(
    req: HttpRequest<unknown>,
    next: HttpHandler
  ): Observable<HttpEvent<unknown>> {
    if (this.isRefreshing) {
      return throwError(() => new Error('Token refresh in progress'));
    }

    this.isRefreshing = true;
    return this.auth.refreshToken().pipe(
      switchMap((result) => {
        this.isRefreshing = false;
        if (!result) {
          return throwError(() => new Error('Refresh failed'));
        }
        const cloned = req.clone({
          setHeaders: { Authorization: `Bearer ${this.auth.getToken()}` },
        });
        return next.handle(cloned);
      }),
      catchError((err) => {
        this.isRefreshing = false;
        this.auth.logout();
        return throwError(() => err);
      })
    );
  }
}
