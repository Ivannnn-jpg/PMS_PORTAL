import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { TokenService } from '../services/token.service';

export const guestGuard: CanActivateFn = () => {
  const tokenService = inject(TokenService);
  const router = inject(Router);

  if (!tokenService.isValid()) {
    return true;
  }

  const user = tokenService.getUser<{ role: string }>();
  if (user?.role === 'admin') {
    return router.createUrlTree(['/admin/dashboard']);
  }
  return router.createUrlTree(['/member/dashboard']);
};
