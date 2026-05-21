"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.ResetPasswordComponent = void 0;
var core_1 = require("@angular/core");
var common_1 = require("@angular/common");
var forms_1 = require("@angular/forms");
var router_1 = require("@angular/router");
var ResetPasswordComponent = /** @class */ (function () {
    function ResetPasswordComponent(authService, route, router) {
        this.authService = authService;
        this.route = route;
        this.router = router;
        this.token = '';
        this.password = '';
        this.confirmPassword = '';
        this.isLoading = false;
        this.errorMessage = '';
        this.successMessage = '';
    }
    ResetPasswordComponent.prototype.ngOnInit = function () {
        this.token = this.route.snapshot.queryParamMap.get('token') || '';
        if (!this.token) {
            this.errorMessage = 'Invalid or missing reset token. Please request a new password reset.';
        }
    };
    ResetPasswordComponent.prototype.onSubmit = function () {
        if (!this.token) {
            this.errorMessage = 'No reset token provided.';
            return;
        }
        if (this.password !== this.confirmPassword) {
            this.errorMessage = 'Passwords do not match.';
            return;
        }
        if (this.password.length < 6) {
            this.errorMessage = 'Password must be at least 6 characters.';
            return;
        }
        this.isLoading = true;
        this.errorMessage = '';
    };
    ResetPasswordComponent = __decorate([
        core_1.Component({
            selector: 'app-reset-password',
            standalone: true,
            imports: [common_1.CommonModule, forms_1.FormsModule, router_1.RouterModule],
            templateUrl: './reset-password.html',
            styleUrls: ['./reset-password.css']
        })
    ], ResetPasswordComponent);
    return ResetPasswordComponent;
}());
exports.ResetPasswordComponent = ResetPasswordComponent;
