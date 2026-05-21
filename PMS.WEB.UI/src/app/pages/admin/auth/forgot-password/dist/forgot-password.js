"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.ForgotPasswordComponent = void 0;
var core_1 = require("@angular/core");
var common_1 = require("@angular/common");
var forms_1 = require("@angular/forms");
var router_1 = require("@angular/router");
var ForgotPasswordComponent = /** @class */ (function () {
    function ForgotPasswordComponent(authService, router) {
        this.authService = authService;
        this.router = router;
        this.email = '';
        this.isLoading = false;
        this.successMessage = '';
        this.errorMessage = '';
        this.resetToken = '';
    }
    ForgotPasswordComponent.prototype.onSubmit = function () {
        if (!this.email)
            return;
        this.isLoading = true;
        this.successMessage = '';
        this.errorMessage = '';
    };
    ForgotPasswordComponent.prototype.goToReset = function () {
        if (this.resetToken) {
            this.router.navigate(['/reset-password'], { queryParams: { token: this.resetToken } });
        }
    };
    ForgotPasswordComponent = __decorate([
        core_1.Component({
            selector: 'app-forgot-password',
            standalone: true,
            imports: [common_1.CommonModule, forms_1.FormsModule, router_1.RouterModule],
            templateUrl: './forgot-password.html',
            styleUrls: ['./forgot-password.css']
        })
    ], ForgotPasswordComponent);
    return ForgotPasswordComponent;
}());
exports.ForgotPasswordComponent = ForgotPasswordComponent;
