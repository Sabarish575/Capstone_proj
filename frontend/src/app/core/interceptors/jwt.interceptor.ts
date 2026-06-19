import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { NotificationService } from '../services/notification.service';

const PUBLIC_GET_URLS = [
  '/api/products'
];

const AUTH_PUBLIC_URLS = ['/api/auth/login', '/api/auth/register'];

function isPublicGetUrl(url: string, method: string): boolean {
  return method === 'GET' && PUBLIC_GET_URLS.some(pub => url.includes(pub));
}

function isAuthPublicUrl(url: string): boolean {
  return AUTH_PUBLIC_URLS.some(pub => url.includes(pub));
}

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const notification = inject(NotificationService);

  const token = authService.getToken();

  if (token && !isPublicGetUrl(req.url, req.method)) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
        if (isPublicGetUrl(req.url, req.method) || isAuthPublicUrl(req.url)) {
          return throwError(() => error);
        }
        authService.logout();
        notification.error('Session Expired. Please Login Again.');
        router.navigate(['/login']);
      } else if (error.status === 403) {
        notification.error('You do not have permission to access this resource.');
      } else if (error.status === 0) {
        notification.error('Server Unavailable. Please Try Again Later.');
      } else if (error.error?.message) {
        notification.error(error.error.message);
      } else if (error.error?.msg) {
        notification.error(error.error.msg);
      } else {
        notification.error('An Error Occurred. Please Try Again.');
      }
      return throwError(() => error);
    })
  );
};
