"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.VerifyEmailComponent = void 0;
var core_1 = require("@angular/core");
var common_1 = require("@angular/common");
var router_1 = require("@angular/router");
var environment_1 = require("../../../../environment/environment");
var VerifyEmailComponent = /** @class */ (function () {
    function VerifyEmailComponent(route, router, http) {
        this.route = route;
        this.router = router;
        this.http = http;
        this.state = 'pending';
        this.errorMessage = '';
        this.isResending = false;
        this.currentYear = new Date().getFullYear();
        this.registeredEmail = '';
        this.countdown = 3;
    }
    // =========================================
    // INIT
    // =========================================
    VerifyEmailComponent.prototype.ngOnInit = function () {
        this.registeredEmail =
            this.route.snapshot.queryParamMap.get('email') || '';
        // No email → back to register
        if (!this.registeredEmail) {
            this.router.navigate(['/auth/register']);
            return;
        }
        // Auto redirect
        this.startRedirectCountdown();
    };
    // =========================================
    // AUTO REDIRECT
    // =========================================
    VerifyEmailComponent.prototype.startRedirectCountdown = function () {
        var _this = this;
        clearInterval(this.redirectTimer);
        this.redirectTimer = setInterval(function () {
            if (_this.countdown > 1) {
                _this.countdown--;
            }
            else {
                clearInterval(_this.redirectTimer);
                _this.goToVerifyCode();
            }
        }, 1000);
    };
    // =========================================
    // GO TO VERIFY CODE PAGE
    // =========================================
    VerifyEmailComponent.prototype.goToVerifyCode = function () {
        this.router.navigate(['/auth/verify-code'], {
            queryParams: {
                email: this.registeredEmail
            }
        });
    };
    // =========================================
    // RESEND VERIFICATION
    // =========================================
    VerifyEmailComponent.prototype.resendVerification = function () {
        var _this = this;
        if (this.isResending ||
            !this.registeredEmail) {
            return;
        }
        this.isResending = true;
        this.http.post(environment_1.environment.apiUrl + "/auth/resend-verification", {
            email: this.registeredEmail
        })
            .subscribe({
            next: function (response) {
                _this.state = 'resent';
                _this.isResending = false;
                // Redirect after resend
                setTimeout(function () {
                    _this.goToVerifyCode();
                }, 1500);
            },
            error: function (err) {
                var _a;
                _this.state = 'error';
                _this.errorMessage =
                    ((_a = err.error) === null || _a === void 0 ? void 0 : _a.message) ||
                        'Failed to resend verification code';
                _this.isResending = false;
            }
        });
    };
    // =========================================
    // DESTROY
    // =========================================
    VerifyEmailComponent.prototype.ngOnDestroy = function () {
        clearInterval(this.redirectTimer);
    };
    VerifyEmailComponent = __decorate([
        core_1.Component({
            selector: 'app-verify-email',
            standalone: true,
            imports: [
                common_1.CommonModule,
                router_1.RouterModule
            ],
            templateUrl: './verify-email.component.html',
            styleUrls: ['./verify-email.component.scss']
        })
    ], VerifyEmailComponent);
    return VerifyEmailComponent;
}());
exports.VerifyEmailComponent = VerifyEmailComponent;
