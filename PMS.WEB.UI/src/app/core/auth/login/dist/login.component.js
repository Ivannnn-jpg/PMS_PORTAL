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
var shared_module_1 = require("../../../shared/module/shared/shared.module");
var LoginComponent = /** @class */ (function () {
    function LoginComponent(authService, router) {
        this.authService = authService;
        this.router = router;
        this.email = '';
        this.password = '';
    }
    LoginComponent.prototype.onSubmit = function () {
        var _this = this;
        var payload = {
            email: this.email,
            password: this.password
        };
        this.authService.login(payload).subscribe({
            next: function () { return _this.router.navigate(['/member/dashboard']); },
            error: function (err) {
                console.error(err.error.message);
                alert(err.error.message);
            }
        });
    };
    LoginComponent = __decorate([
        core_1.Component({
            selector: 'app-login',
            imports: [shared_module_1.SharedModule],
            templateUrl: './login.component.html',
            styleUrl: './login.component.scss'
        })
    ], LoginComponent);
    return LoginComponent;
}());
exports.LoginComponent = LoginComponent;
