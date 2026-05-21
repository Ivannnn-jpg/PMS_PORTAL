"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.VerifyCodeComponent = void 0;
var core_1 = require("@angular/core");
var common_1 = require("@angular/common");
var forms_1 = require("@angular/forms");
var router_1 = require("@angular/router");
var environment_1 = require("../../../../environment/environment");
var VerifyCodeComponent = /** @class */ (function () {
    function VerifyCodeComponent(route, router, http) {
        this.route = route;
        this.router = router;
        this.http = http;
        this.otp = ['', '', '', '', '', ''];
        this.otpArray = Array(6).fill(0);
        this.registeredEmail = '';
        this.countdown = 55;
        this.isVerifying = false;
        this.isResending = false;
        this.errorMessage = '';
        this.successMessage = '';
        this.currentYear = new Date().getFullYear();
    }
    VerifyCodeComponent.prototype.ngOnInit = function () {
        this.registeredEmail =
            this.route.snapshot.queryParamMap.get('email') || '';
        if (!this.registeredEmail) {
            this.router.navigate(['/auth/register']);
            return;
        }
        this.startCountdown();
    };
    // ================================
    // OTP INPUT
    // ================================
    VerifyCodeComponent.prototype.onOtpInput = function (event, index) {
        var input = event.target;
        input.value = input.value.replace(/[^0-9]/g, '');
        this.otp[index] = input.value;
        // Move next
        if (input.value && index < 5) {
            this.focusInput(index + 1);
        }
        // Auto verify
        var code = this.otp.join('');
        if (code.length === 6) {
            this.verifyCode();
        }
    };
    VerifyCodeComponent.prototype.onOtpKeydown = function (event, index) {
        var input = event.target;
        // Backspace previous
        if (event.key === 'Backspace' &&
            !input.value &&
            index > 0) {
            this.focusInput(index - 1);
        }
        // Arrow left
        if (event.key === 'ArrowLeft' && index > 0) {
            this.focusInput(index - 1);
        }
        // Arrow right
        if (event.key === 'ArrowRight' && index < 5) {
            this.focusInput(index + 1);
        }
    };
    VerifyCodeComponent.prototype.onPaste = function (event) {
        var _this = this;
        var _a;
        event.preventDefault();
        var pastedData = ((_a = event.clipboardData) === null || _a === void 0 ? void 0 : _a.getData('text')) || '';
        var numbers = pastedData.replace(/\D/g, '').slice(0, 6);
        if (numbers.length === 6) {
            this.otp = numbers.split('');
            setTimeout(function () {
                _this.focusInput(5);
            });
            this.verifyCode();
        }
    };
    VerifyCodeComponent.prototype.focusInput = function (index) {
        var input = this.otpInputs.toArray()[index];
        input === null || input === void 0 ? void 0 : input.nativeElement.focus();
    };
    // ================================
    // VERIFY CODE
    // ================================
    VerifyCodeComponent.prototype.verifyCode = function () {
        var _this = this;
        if (this.isVerifying)
            return;
        var code = this.otp.join('');
        if (code.length !== 6) {
            return;
        }
        this.isVerifying = true;
        this.errorMessage = '';
        this.successMessage = '';
        this.http.post(environment_1.environment.apiUrl + "/auth/verify-code", {
            email: this.registeredEmail,
            code: code
        })
            .subscribe({
            next: function (response) {
                _this.isVerifying = false;
                _this.successMessage =
                    response.message ||
                        'Email verified successfully!';
                setTimeout(function () {
                    _this.router.navigate(['/auth/login'], {
                        queryParams: {
                            verified: 'true'
                        }
                    });
                }, 1500);
            },
            error: function (err) {
                var _a;
                _this.isVerifying = false;
                _this.errorMessage =
                    ((_a = err.error) === null || _a === void 0 ? void 0 : _a.message) ||
                        'Invalid or expired verification code';
                _this.clearOtp();
            }
        });
    };
    // ================================
    // RESEND CODE
    // ================================
    VerifyCodeComponent.prototype.resendCode = function () {
        var _this = this;
        if (this.countdown > 0 ||
            this.isResending) {
            return;
        }
        this.isResending = true;
        this.errorMessage = '';
        this.successMessage = '';
        this.http.post(environment_1.environment.apiUrl + "/auth/resend-verification", {
            email: this.registeredEmail
        })
            .subscribe({
            next: function (response) {
                _this.isResending = false;
                _this.successMessage =
                    response.message ||
                        'Verification code resent successfully';
                _this.countdown = 55;
                _this.startCountdown();
                _this.clearOtp();
            },
            error: function (err) {
                var _a;
                _this.isResending = false;
                _this.errorMessage =
                    ((_a = err.error) === null || _a === void 0 ? void 0 : _a.message) ||
                        'Failed to resend verification code';
            }
        });
    };
    // ================================
    // TIMER
    // ================================
    VerifyCodeComponent.prototype.startCountdown = function () {
        var _this = this;
        clearInterval(this.timer);
        this.timer = setInterval(function () {
            if (_this.countdown > 0) {
                _this.countdown--;
            }
            else {
                clearInterval(_this.timer);
            }
        }, 1000);
    };
    // ================================
    // CLEAR OTP
    // ================================
    VerifyCodeComponent.prototype.clearOtp = function () {
        var _this = this;
        this.otp = ['', '', '', '', '', ''];
        setTimeout(function () {
            _this.focusInput(0);
        });
    };
    // ================================
    // CHANGE EMAIL
    // ================================
    VerifyCodeComponent.prototype.changeEmail = function () {
        this.router.navigate(['/auth/register']);
    };
    // ================================
    // DESTROY
    // ================================
    VerifyCodeComponent.prototype.ngOnDestroy = function () {
        clearInterval(this.timer);
    };
    __decorate([
        core_1.ViewChildren('otpInput')
    ], VerifyCodeComponent.prototype, "otpInputs");
    VerifyCodeComponent = __decorate([
        core_1.Component({
            selector: 'app-verify-code',
            standalone: true,
            imports: [
                common_1.CommonModule,
                forms_1.FormsModule,
                router_1.RouterModule
            ],
            templateUrl: './verify-code.component.html',
            styleUrls: ['./verify-code.component.scss']
        })
    ], VerifyCodeComponent);
    return VerifyCodeComponent;
}());
exports.VerifyCodeComponent = VerifyCodeComponent;
