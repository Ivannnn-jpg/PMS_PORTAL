"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.AuthService = void 0;
var core_1 = require("@angular/core");
var environment_1 = require("../../../environment/environment");
var rxjs_1 = require("rxjs");
var AuthService = /** @class */ (function () {
    function AuthService(http, tokenService) {
        this.http = http;
        this.tokenService = tokenService;
        this.baseUrl = environment_1.environment.apiUrl + "/auth";
    }
    AuthService.prototype.login = function (data) {
        var _this = this;
        return this.http.post(this.baseUrl + "/login", data).pipe(rxjs_1.tap(function (res) { return _this.tokenService.set(res.token); }));
    };
    AuthService.prototype.register = function (data) {
        var _this = this;
        return this.http.post(this.baseUrl + "/register", data).pipe(rxjs_1.tap(function (res) { return _this.tokenService.set(res.token); }));
    };
    AuthService.prototype.logout = function () {
        this.tokenService.remove();
    };
    AuthService = __decorate([
        core_1.Injectable({
            providedIn: 'root'
        })
    ], AuthService);
    return AuthService;
}());
exports.AuthService = AuthService;
