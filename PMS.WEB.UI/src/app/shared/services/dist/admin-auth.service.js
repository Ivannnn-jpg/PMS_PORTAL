"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.AdminAuthService = void 0;
var core_1 = require("@angular/core");
var operators_1 = require("rxjs/operators");
var environment_1 = require("../../../environment/environment");
var AdminAuthService = /** @class */ (function () {
    function AdminAuthService(http, router) {
        this.http = http;
        this.router = router;
        this.apiUrl = environment_1.environment.apiUrl;
        this.TOKEN_KEY = 'admin_token'; // separate from member_token
    }
    AdminAuthService.prototype.login = function (credentials) {
        var _this = this;
        return this.http
            .post(this.apiUrl + "/auth/login", credentials)
            .pipe(operators_1.tap(function (res) {
            localStorage.setItem(_this.TOKEN_KEY, res.token);
        }));
    };
    AdminAuthService.prototype.logout = function () {
        localStorage.removeItem(this.TOKEN_KEY);
        this.router.navigate(['/admin/login']);
    };
    AdminAuthService.prototype.getToken = function () {
        return localStorage.getItem(this.TOKEN_KEY);
    };
    AdminAuthService.prototype.isLoggedIn = function () {
        var token = this.getToken();
        if (!token)
            return false;
        try {
            var payload = JSON.parse(atob(token.split('.')[1]));
            var notExpired = Date.now() < payload.exp * 1000;
            var isAdmin = payload.role === 'admin';
            return notExpired && isAdmin;
        }
        catch (_a) {
            return false;
        }
    };
    AdminAuthService.prototype.getAdminInfo = function () {
        var token = this.getToken();
        if (!token)
            return null;
        try {
            return JSON.parse(atob(token.split('.')[1]));
        }
        catch (_a) {
            return null;
        }
    };
    AdminAuthService = __decorate([
        core_1.Injectable({ providedIn: 'root' })
    ], AdminAuthService);
    return AdminAuthService;
}());
exports.AdminAuthService = AdminAuthService;
