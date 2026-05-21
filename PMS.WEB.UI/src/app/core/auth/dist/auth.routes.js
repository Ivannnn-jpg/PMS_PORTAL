"use strict";
exports.__esModule = true;
exports.AUTH_ROUTES = void 0;
var register_component_1 = require("./register/register.component");
var login_component_1 = require("./login/login.component");
exports.AUTH_ROUTES = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', component: login_component_1.LoginComponent },
    { path: 'register', component: register_component_1.RegisterComponent },
    {
        path: 'forgot-password',
        loadComponent: function () { return Promise.resolve().then(function () { return require('./forgot-password/forgot-password.component'); }).then(function (m) { return m.ForgotPasswordComponent; }); }
    },
    {
        path: 'reset-password',
        loadComponent: function () { return Promise.resolve().then(function () { return require('./reset-password/reset-password.component'); }).then(function (m) { return m.ResetPasswordComponent; }); }
    },
    {
        path: 'verify-email',
        loadComponent: function () { return Promise.resolve().then(function () { return require('./verify-email/verify-email.component'); }).then(function (m) { return m.VerifyEmailComponent; }); }
    },
    {
        path: 'verify-code',
        loadComponent: function () { return Promise.resolve().then(function () { return require('./verify-code/verify-code.component'); }).then(function (m) { return m.VerifyCodeComponent; }); }
    },
];
