"use strict";
exports.__esModule = true;
exports.routes = void 0;
var auth_layout_component_1 = require("./shared/layout/components/auth-layout.component");
var member_layout_1 = require("./core/layout/member-layout/member-layout");
var auth_guard_1 = require("./shared/guards/auth.guard");
var guest_guard_1 = require("./shared/guards/guest.guard");
var admin_guard_1 = require("./core/guards/admin.guard");
var admin_routes_1 = require("./pages/admin/admin.routes");
var admin_layout_1 = require("./core/layout/admin-layout/admin-layout");
exports.routes = [
    // ── Root → admin login ──
    { path: '', redirectTo: 'admin/login', pathMatch: 'full' },
    // ── /login shortcut → member login (so /login doesn't 404 after logout) ──
    { path: 'login', redirectTo: 'auth/login', pathMatch: 'full' },
    // ── Admin standalone auth (no guard — public) ──
    {
        path: 'admin/login',
        loadComponent: function () {
            return Promise.resolve().then(function () { return require('./pages/admin/auth/login/login'); }).then(function (m) { return m.LoginComponent; });
        }
    },
    {
        path: 'admin/forgot-password',
        loadComponent: function () {
            return Promise.resolve().then(function () { return require('./pages/admin/auth/forgot-password/forgot-password'); }).then(function (m) { return m.ForgotPasswordComponent; });
        }
    },
    {
        path: 'admin/reset-password',
        loadComponent: function () {
            return Promise.resolve().then(function () { return require('./pages/admin/auth/reset-password/reset-password'); }).then(function (m) { return m.ResetPasswordComponent; });
        }
    },
    // ── Admin area (protected) ──
    {
        path: 'admin',
        component: admin_layout_1.AdminLayoutComponent,
        canActivate: [admin_guard_1.adminGuard],
        children: admin_routes_1.ADMIN_ROUTES
    },
    // ── Member auth (login / register) ──
    {
        path: 'auth',
        component: auth_layout_component_1.AuthLayoutComponent,
        canActivate: [guest_guard_1.guestGuard],
        children: [
            {
                path: '',
                loadChildren: function () {
                    return Promise.resolve().then(function () { return require('./core/auth/auth.routes'); }).then(function (m) { return m.AUTH_ROUTES; });
                }
            },
        ]
    },
    // ── Member dashboard ──
    {
        path: 'member',
        component: member_layout_1.MemberLayoutComponent,
        canActivate: [auth_guard_1.authGuard],
        children: [
            {
                path: '',
                loadChildren: function () {
                    return Promise.resolve().then(function () { return require('./pages/pages.routes'); }).then(function (m) { return m.PAGES_ROUTES; });
                }
            },
        ]
    },
    // ── Public certificate verification (no auth required) ──
    // ── 404 fallback ──
    { path: '**', redirectTo: 'admin/login' },
];
