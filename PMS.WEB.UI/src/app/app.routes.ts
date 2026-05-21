import { Routes } from '@angular/router';
import { AuthLayoutComponent } from './shared/layout/components/auth-layout.component';
import { MemberLayoutComponent } from './core/layout/member-layout/member-layout';
import { authGuard } from './shared/guards/auth.guard';
import { guestGuard } from './shared/guards/guest.guard';
import { adminGuard } from './core/guards/admin.guard';
import { ADMIN_ROUTES } from './pages/admin/admin.routes';
import { AdminLayoutComponent } from './core/layout/admin-layout/admin-layout';

export const routes: Routes = [
  // ── Root → admin login ──
  { path: '', redirectTo: 'admin/login', pathMatch: 'full' },

  // ── /login shortcut → member login (so /login doesn't 404 after logout) ──
  { path: 'login', redirectTo: 'auth/login', pathMatch: 'full' },

  // ── Admin standalone auth (no guard — public) ──
  {
    path: 'admin/login',
    loadComponent: () =>
      import('./pages/admin/auth/login/login').then((m) => m.LoginComponent),
  },
  {
    path: 'admin/forgot-password',
    loadComponent: () =>
      import('./pages/admin/auth/forgot-password/forgot-password').then((m) => m.ForgotPasswordComponent),
  },
  {
    path: 'admin/reset-password',
    loadComponent: () =>
      import('./pages/admin/auth/reset-password/reset-password').then((m) => m.ResetPasswordComponent),
  },

  // ── Admin area (protected) ──
  {
    path: 'admin',
    component: AdminLayoutComponent,
    canActivate: [adminGuard],
    children: ADMIN_ROUTES,
  },

  // ── Member auth (login / register) ──
  {
    path: 'auth',
    component: AuthLayoutComponent,
    canActivate: [guestGuard],
    children: [
      {
        path: '',
        loadChildren: () =>
          import('./core/auth/auth.routes').then((m) => m.AUTH_ROUTES),
      },
    ],
  },

  // ── Member dashboard ──
  {
    path: 'member',
    component: MemberLayoutComponent,
    canActivate: [authGuard],
    children: [
      {
        path: '',
        loadChildren: () =>
          import('./pages/pages.routes').then((m) => m.PAGES_ROUTES),
      },
    ],
  },

  // ── Public certificate verification (no auth required) ──
  {
    path: 'cert/verify/:certNo',
    loadComponent: () =>
      import('./pages/cert-verify/cert-verify.component').then(
        (m) => m.CertVerifyComponent,
      ),
  },

  // ── 404 fallback ──
  { path: '**', redirectTo: 'admin/login' },
];
