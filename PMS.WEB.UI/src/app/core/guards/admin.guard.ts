import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { TokenService } from '../../shared/services/token.service';

export const adminGuard: CanActivateFn = () => {
  const tokenSvc = inject(TokenService);
  const router   = inject(Router);

  if (!tokenSvc.isValid()) {
    router.navigate(['/admin/login']);
    return false;
  }

  const user = tokenSvc.getUser<{ role: string }>();
  if (!user || user.role !== 'admin') {
    tokenSvc.clearAll();
    router.navigate(['/admin/login']);
    return false;
  }

  return true;
};
