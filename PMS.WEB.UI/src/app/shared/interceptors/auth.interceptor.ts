import { HttpInterceptorFn, HttpRequest, HttpHandlerFn, HttpErrorResponse } from '@angular/common/http';
import { inject }     from '@angular/core';
import { Router }     from '@angular/router';
import { catchError, switchMap, throwError } from 'rxjs';
import { TokenService } from '../services/token.service';
import { AuthService }  from '../services/auth.service';

export const authInterceptor: HttpInterceptorFn = (req: HttpRequest<unknown>, next: HttpHandlerFn) => {
  const tokenSvc = inject(TokenService);
  const authSvc  = inject(AuthService);
  const router   = inject(Router);

  const token = tokenSvc.get();
  const authed = token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req;

  return next(authed).pipe(
    catchError((err: HttpErrorResponse) => {
      // Skip refresh on auth endpoints to prevent loops
      if (err.status === 401 && !req.url.includes('/auth/')) {
        const refresh = tokenSvc.getRefresh();
        if (refresh) {
          return authSvc.refresh().pipe(
            switchMap(res => {
              const retried = req.clone({ setHeaders: { Authorization: `Bearer ${res.token}` } });
              return next(retried);
            }),
            catchError(() => {
              authSvc.logout();
              return throwError(() => err);
            })
          );
        }
        authSvc.logout();
      }
      return throwError(() => err);
    })
  );
};
