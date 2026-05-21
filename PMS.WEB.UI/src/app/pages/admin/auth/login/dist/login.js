"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.LoginComponent = void 0;
var core_1 = require("@angular/core");
var common_1 = require("@angular/common");
var forms_1 = require("@angular/forms");
var router_1 = require("@angular/router");
var LoginComponent = /** @class */ (function () {
    function LoginComponent(authService, router) {
        this.authService = authService;
        this.router = router;
        this.email = '';
        this.password = '';
        this.rememberMe = false;
        this.isLoading = false;
        this.errorMessage = '';
        this.showPassword = false;
        this.currentYear = new Date().getFullYear();
    }
    LoginComponent.prototype.ngOnInit = function () { };
    LoginComponent.prototype.togglePassword = function () {
        this.showPassword = !this.showPassword;
    };
    LoginComponent.prototype.onSubmit = function () {
        var _this = this;
        if (!this.email || !this.password)
            return;
        this.isLoading = true;
        this.errorMessage = '';
        this.authService.login({ email: this.email, password: this.password }).subscribe({
            next: function () {
                // Redirect to dashboard on success
                _this.router.navigate(['/admin/dashboard']);
            },
            error: function (err) {
                _this.errorMessage = err.message || 'Invalid email or password. Please try again.';
                _this.isLoading = false;
            }
        });
    };
    LoginComponent = __decorate([
        core_1.Component({
            selector: 'app-login',
            standalone: true,
            imports: [common_1.CommonModule, forms_1.FormsModule, router_1.RouterModule],
            templateUrl: './login.html',
            styleUrls: ['./login.css']
        })
    ], LoginComponent);
    return LoginComponent;
}());
exports.LoginComponent = LoginComponent;
