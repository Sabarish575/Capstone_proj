import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { NotificationService } from '../services/notification.service';

export const roleGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const notification = inject(NotificationService);

  const expectedRoles = route.data['roles'] as string[];
  const userRole = authService.getRole();

  if (userRole && expectedRoles && expectedRoles.includes(userRole)) {
    return true;
  }

  notification.error('Unauthorized Access');
  router.navigate(['/']);
  return false;
};
