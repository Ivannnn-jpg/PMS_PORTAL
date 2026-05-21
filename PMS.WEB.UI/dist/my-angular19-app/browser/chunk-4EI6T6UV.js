import {
  ActivatedRoute,
  Router,
  RouterModule
} from "./chunk-P42OOR57.js";
import {
  DefaultValueAccessor,
  FormsModule,
  MaxLengthValidator,
  NgControlStatus,
  NgModel
} from "./chunk-XKROC2Y7.js";
import {
  environment
} from "./chunk-ISJUEPJY.js";
import {
  HttpClient
} from "./chunk-OZNHZY64.js";
import {
  CommonModule,
  Component,
  NgForOf,
  NgIf,
  ViewChildren,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵqueryRefresh,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuery
} from "./chunk-NHDL425O.js";
import "./chunk-YP43Q66R.js";

// src/app/core/auth/verify-code/verify-code.component.ts
var _c0 = ["otpInput"];
function VerifyCodeComponent_input_61_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "input", 68, 0);
    \u0275\u0275twoWayListener("ngModelChange", function VerifyCodeComponent_input_61_Template_input_ngModelChange_0_listener($event) {
      const i_r2 = \u0275\u0275restoreView(_r1).index;
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.otp[i_r2], $event) || (ctx_r2.otp[i_r2] = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("input", function VerifyCodeComponent_input_61_Template_input_input_0_listener($event) {
      const i_r2 = \u0275\u0275restoreView(_r1).index;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onOtpInput($event, i_r2));
    })("keydown", function VerifyCodeComponent_input_61_Template_input_keydown_0_listener($event) {
      const i_r2 = \u0275\u0275restoreView(_r1).index;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onOtpKeydown($event, i_r2));
    })("paste", function VerifyCodeComponent_input_61_Template_input_paste_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onPaste($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const i_r2 = ctx.index;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.otp[i_r2]);
  }
}
function VerifyCodeComponent_div_62_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 69);
    \u0275\u0275element(1, "i", 70);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.errorMessage);
  }
}
function VerifyCodeComponent_div_63_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 71);
    \u0275\u0275element(1, "i", 72);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.successMessage);
  }
}
function VerifyCodeComponent_div_64_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 73);
    \u0275\u0275element(1, "span", 74);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Verifying code\u2026");
    \u0275\u0275elementEnd()();
  }
}
function VerifyCodeComponent_span_91_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 75);
  }
}
function VerifyCodeComponent_i_92_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 76);
  }
}
function VerifyCodeComponent_span_93_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Resend Code in ", ctx_r2.countdown, "s");
  }
}
function VerifyCodeComponent_span_94_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Resend Verification Code");
    \u0275\u0275elementEnd();
  }
}
var VerifyCodeComponent = class _VerifyCodeComponent {
  route;
  router;
  http;
  otpInputs;
  otp = ["", "", "", "", "", ""];
  otpArray = Array(6).fill(0);
  registeredEmail = "";
  countdown = 55;
  timer;
  isVerifying = false;
  isResending = false;
  errorMessage = "";
  successMessage = "";
  currentYear = (/* @__PURE__ */ new Date()).getFullYear();
  constructor(route, router, http) {
    this.route = route;
    this.router = router;
    this.http = http;
  }
  ngOnInit() {
    this.registeredEmail = this.route.snapshot.queryParamMap.get("email") || "";
    if (!this.registeredEmail) {
      this.router.navigate(["/auth/register"]);
      return;
    }
    this.startCountdown();
  }
  // ================================
  // OTP INPUT
  // ================================
  onOtpInput(event, index) {
    const input = event.target;
    input.value = input.value.replace(/[^0-9]/g, "");
    this.otp[index] = input.value;
    if (input.value && index < 5) {
      this.focusInput(index + 1);
    }
    const code = this.otp.join("");
    if (code.length === 6) {
      this.verifyCode();
    }
  }
  onOtpKeydown(event, index) {
    const input = event.target;
    if (event.key === "Backspace" && !input.value && index > 0) {
      this.focusInput(index - 1);
    }
    if (event.key === "ArrowLeft" && index > 0) {
      this.focusInput(index - 1);
    }
    if (event.key === "ArrowRight" && index < 5) {
      this.focusInput(index + 1);
    }
  }
  onPaste(event) {
    event.preventDefault();
    const pastedData = event.clipboardData?.getData("text") || "";
    const numbers = pastedData.replace(/\D/g, "").slice(0, 6);
    if (numbers.length === 6) {
      this.otp = numbers.split("");
      setTimeout(() => {
        this.focusInput(5);
      });
      this.verifyCode();
    }
  }
  focusInput(index) {
    const input = this.otpInputs.toArray()[index];
    input?.nativeElement.focus();
  }
  // ================================
  // VERIFY CODE
  // ================================
  verifyCode() {
    if (this.isVerifying)
      return;
    const code = this.otp.join("");
    if (code.length !== 6) {
      return;
    }
    this.isVerifying = true;
    this.errorMessage = "";
    this.successMessage = "";
    this.http.post(`${environment.apiUrl}/auth/verify-code`, {
      email: this.registeredEmail,
      code
    }).subscribe({
      next: (response) => {
        this.isVerifying = false;
        this.successMessage = response.message || "Email verified successfully!";
        setTimeout(() => {
          this.router.navigate(["/auth/login"], {
            queryParams: {
              verified: "true"
            }
          });
        }, 1500);
      },
      error: (err) => {
        this.isVerifying = false;
        this.errorMessage = err.error?.message || "Invalid or expired verification code";
        this.clearOtp();
      }
    });
  }
  // ================================
  // RESEND CODE
  // ================================
  resendCode() {
    if (this.countdown > 0 || this.isResending) {
      return;
    }
    this.isResending = true;
    this.errorMessage = "";
    this.successMessage = "";
    this.http.post(`${environment.apiUrl}/auth/resend-verification`, {
      email: this.registeredEmail
    }).subscribe({
      next: (response) => {
        this.isResending = false;
        this.successMessage = response.message || "Verification code resent successfully";
        this.countdown = 55;
        this.startCountdown();
        this.clearOtp();
      },
      error: (err) => {
        this.isResending = false;
        this.errorMessage = err.error?.message || "Failed to resend verification code";
      }
    });
  }
  // ================================
  // TIMER
  // ================================
  startCountdown() {
    clearInterval(this.timer);
    this.timer = setInterval(() => {
      if (this.countdown > 0) {
        this.countdown--;
      } else {
        clearInterval(this.timer);
      }
    }, 1e3);
  }
  // ================================
  // CLEAR OTP
  // ================================
  clearOtp() {
    this.otp = ["", "", "", "", "", ""];
    setTimeout(() => {
      this.focusInput(0);
    });
  }
  // ================================
  // CHANGE EMAIL
  // ================================
  changeEmail() {
    this.router.navigate(["/auth/register"]);
  }
  // ================================
  // DESTROY
  // ================================
  ngOnDestroy() {
    clearInterval(this.timer);
  }
  static \u0275fac = function VerifyCodeComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _VerifyCodeComponent)(\u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(HttpClient));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _VerifyCodeComponent, selectors: [["app-verify-code"]], viewQuery: function VerifyCodeComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuery(_c0, 5);
    }
    if (rf & 2) {
      let _t;
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.otpInputs = _t);
    }
  }, decls: 101, vars: 11, consts: [["otpInput", ""], [1, "vc-page"], [1, "vc-bg"], [1, "bg-orb", "orb-1"], [1, "bg-orb", "orb-2"], [1, "bg-orb", "orb-3"], [1, "bg-orb", "orb-4"], ["viewBox", "0 0 200 800", "preserveAspectRatio", "xMidYMid slice", "xmlns", "http://www.w3.org/2000/svg", 1, "bg-dna"], ["d", "M30,0 C80,50 20,100 80,150 C140,200 80,250 80,300 C80,350 20,400 80,450 C140,500 80,550 30,600 C80,650 140,700 80,750 C20,800 80,850 30,900", 1, "strand-a"], ["d", "M70,0 C20,50 80,100 20,150 C-40,200 20,250 20,300 C20,350 80,400 20,450 C-40,500 20,550 70,600 C20,650 -40,700 20,750 C80,800 20,850 70,900", 1, "strand-b"], ["x1", "30", "y1", "0", "x2", "70", "y2", "0", 1, "rung"], ["x1", "80", "y1", "75", "x2", "20", "y2", "75", 1, "rung"], ["x1", "30", "y1", "150", "x2", "70", "y2", "150", 1, "rung"], ["x1", "80", "y1", "225", "x2", "20", "y2", "225", 1, "rung"], ["x1", "30", "y1", "300", "x2", "70", "y2", "300", 1, "rung"], ["x1", "80", "y1", "375", "x2", "20", "y2", "375", 1, "rung"], ["x1", "30", "y1", "450", "x2", "70", "y2", "450", 1, "rung"], ["x1", "80", "y1", "525", "x2", "20", "y2", "525", 1, "rung"], ["x1", "30", "y1", "600", "x2", "70", "y2", "600", 1, "rung"], ["x1", "80", "y1", "675", "x2", "20", "y2", "675", 1, "rung"], ["x1", "30", "y1", "750", "x2", "70", "y2", "750", 1, "rung"], [1, "bg-hex"], [1, "bg-spotlight"], [1, "bg-medical"], [1, "med-icon", "m1"], [1, "bi", "bi-envelope-check-fill"], [1, "med-icon", "m2"], [1, "bi", "bi-shield-lock-fill"], [1, "med-icon", "m3"], [1, "bi", "bi-heart-pulse-fill"], [1, "med-icon", "m4"], [1, "bi", "bi-person-badge-fill"], [1, "med-icon", "m5"], [1, "bi", "bi-hospital-fill"], [1, "med-icon", "m6"], [1, "bi", "bi-plus-circle-fill"], [1, "med-icon", "m7"], [1, "bi", "bi-heart-fill"], ["viewBox", "0 0 1440 120", "preserveAspectRatio", "none", "xmlns", "http://www.w3.org/2000/svg", 1, "bg-ecg"], ["d", "\n        M-60,60 L120,60 L148,60 L162,30 L176,90 L190,8 L204,90 L218,60 L400,60\n        L428,60 L442,30 L456,90 L470,8 L484,90 L498,60 L680,60\n        L708,60 L722,30 L736,90 L750,8 L764,90 L778,60 L960,60\n        L988,60 L1002,30 L1016,90 L1030,8 L1044,90 L1058,60 L1240,60\n        L1268,60 L1282,30 L1296,90 L1310,8 L1324,90 L1338,60 L1500,60\n      ", 1, "ecg-path"], ["cx", "0", "cy", "60", "r", "4", 1, "ecg-dot"], [1, "bg-vignette"], [1, "vc-card"], [1, "card-top"], [1, "card-logo"], [1, "vc-body"], [1, "vc-icon-wrap"], [1, "bi", "bi-envelope-paper-heart-fill"], [1, "vc-desc"], [1, "vc-email"], [1, "vc-otp-label"], [1, "otp-group"], ["type", "text", "inputmode", "numeric", "maxlength", "1", "autocomplete", "one-time-code", "class", "otp-input", 3, "ngModel", "ngModelChange", "input", "keydown", "paste", 4, "ngFor", "ngForOf"], ["class", "vc-error-box", 4, "ngIf"], ["class", "vc-success-box", 4, "ngIf"], ["class", "vc-verifying", 4, "ngIf"], [1, "vc-steps"], [1, "vc-step"], [1, "vc-step-num"], [1, "vc-note"], [1, "bi", "bi-info-circle-fill"], [1, "btn-primary", 3, "click", "disabled"], ["class", "spin-ring-sm", 4, "ngIf"], ["class", "bi bi-arrow-repeat", 4, "ngIf"], [4, "ngIf"], [1, "btn-ghost", 3, "click"], [1, "bi", "bi-arrow-left"], [1, "vc-footer"], ["type", "text", "inputmode", "numeric", "maxlength", "1", "autocomplete", "one-time-code", 1, "otp-input", 3, "ngModelChange", "input", "keydown", "paste", "ngModel"], [1, "vc-error-box"], [1, "bi", "bi-exclamation-triangle-fill"], [1, "vc-success-box"], [1, "bi", "bi-check-circle-fill"], [1, "vc-verifying"], [1, "spin-ring"], [1, "spin-ring-sm"], [1, "bi", "bi-arrow-repeat"]], template: function VerifyCodeComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 1)(1, "div", 2);
      \u0275\u0275element(2, "div", 3)(3, "div", 4)(4, "div", 5)(5, "div", 6);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(6, "svg", 7)(7, "g");
      \u0275\u0275element(8, "path", 8)(9, "path", 9)(10, "line", 10)(11, "line", 11)(12, "line", 12)(13, "line", 13)(14, "line", 14)(15, "line", 15)(16, "line", 16)(17, "line", 17)(18, "line", 18)(19, "line", 19)(20, "line", 20);
      \u0275\u0275elementEnd()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275element(21, "div", 21)(22, "div", 22);
      \u0275\u0275elementStart(23, "div", 23)(24, "span", 24);
      \u0275\u0275element(25, "i", 25);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "span", 26);
      \u0275\u0275element(27, "i", 27);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "span", 28);
      \u0275\u0275element(29, "i", 29);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "span", 30);
      \u0275\u0275element(31, "i", 31);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(32, "span", 32);
      \u0275\u0275element(33, "i", 33);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(34, "span", 34);
      \u0275\u0275element(35, "i", 35);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(36, "span", 36);
      \u0275\u0275element(37, "i", 37);
      \u0275\u0275elementEnd()();
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(38, "svg", 38);
      \u0275\u0275element(39, "path", 39)(40, "circle", 40);
      \u0275\u0275elementEnd();
      \u0275\u0275namespaceHTML();
      \u0275\u0275element(41, "div", 41);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(42, "div", 42)(43, "div", 43)(44, "div", 44);
      \u0275\u0275element(45, "i", 25);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(46, "div")(47, "h2");
      \u0275\u0275text(48, "Check Your Inbox");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(49, "p");
      \u0275\u0275text(50, "Enter the 6-digit code we sent you");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(51, "div", 45)(52, "div", 46);
      \u0275\u0275element(53, "i", 47);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(54, "p", 48);
      \u0275\u0275text(55, "We sent a verification code to");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(56, "div", 49);
      \u0275\u0275text(57);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(58, "div", 50);
      \u0275\u0275text(59, "Enter Verification Code");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(60, "div", 51);
      \u0275\u0275template(61, VerifyCodeComponent_input_61_Template, 2, 1, "input", 52);
      \u0275\u0275elementEnd();
      \u0275\u0275template(62, VerifyCodeComponent_div_62_Template, 4, 1, "div", 53)(63, VerifyCodeComponent_div_63_Template, 4, 1, "div", 54)(64, VerifyCodeComponent_div_64_Template, 4, 0, "div", 55);
      \u0275\u0275elementStart(65, "div", 56)(66, "div", 57)(67, "div", 58);
      \u0275\u0275text(68, "1");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(69, "span");
      \u0275\u0275text(70, "Open your email inbox");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(71, "div", 57)(72, "div", 58);
      \u0275\u0275text(73, "2");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(74, "span");
      \u0275\u0275text(75, "Find the email from ");
      \u0275\u0275elementStart(76, "strong");
      \u0275\u0275text(77, "PMS Portal");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(78, "div", 57)(79, "div", 58);
      \u0275\u0275text(80, "3");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(81, "span");
      \u0275\u0275text(82, "Enter the ");
      \u0275\u0275elementStart(83, "strong");
      \u0275\u0275text(84, "6-digit code");
      \u0275\u0275elementEnd();
      \u0275\u0275text(85, " above");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(86, "div", 59);
      \u0275\u0275element(87, "i", 60);
      \u0275\u0275elementStart(88, "span");
      \u0275\u0275text(89, "Check your spam or junk folder if you don't see it within a few minutes.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(90, "button", 61);
      \u0275\u0275listener("click", function VerifyCodeComponent_Template_button_click_90_listener() {
        return ctx.resendCode();
      });
      \u0275\u0275template(91, VerifyCodeComponent_span_91_Template, 1, 0, "span", 62)(92, VerifyCodeComponent_i_92_Template, 1, 0, "i", 63)(93, VerifyCodeComponent_span_93_Template, 2, 1, "span", 64)(94, VerifyCodeComponent_span_94_Template, 2, 0, "span", 64);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(95, "button", 65);
      \u0275\u0275listener("click", function VerifyCodeComponent_Template_button_click_95_listener() {
        return ctx.changeEmail();
      });
      \u0275\u0275element(96, "i", 66);
      \u0275\u0275text(97, " Change Email Address ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(98, "div", 67);
      \u0275\u0275element(99, "i", 27);
      \u0275\u0275text(100);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(57);
      \u0275\u0275textInterpolate(ctx.registeredEmail);
      \u0275\u0275advance(4);
      \u0275\u0275property("ngForOf", ctx.otpArray);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.errorMessage);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.successMessage);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isVerifying);
      \u0275\u0275advance(26);
      \u0275\u0275property("disabled", ctx.countdown > 0 || ctx.isResending);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isResending);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isResending);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.countdown > 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.countdown <= 0);
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate1(" \xA9 ", ctx.currentYear, " Pampanga Medical Society ");
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, FormsModule, DefaultValueAccessor, NgControlStatus, MaxLengthValidator, NgModel, RouterModule], styles: [`@charset "UTF-8";



[_nghost-%COMP%] {
  display: block;
  height: 100vh;
  width: 100%;
}
*[_ngcontent-%COMP%] {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
.vc-page[_ngcontent-%COMP%] {
  position: relative;
  min-height: 100vh;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #020c10;
  overflow: hidden;
  font-family:
    "Inter",
    system-ui,
    sans-serif;
}
.vc-bg[_ngcontent-%COMP%] {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
}
.bg-orb[_ngcontent-%COMP%] {
  position: absolute;
  border-radius: 50%;
  filter: blur(100px);
  animation: _ngcontent-%COMP%_orbDrift linear infinite alternate;
  will-change: transform;
}
.orb-1[_ngcontent-%COMP%] {
  width: 720px;
  height: 720px;
  background:
    radial-gradient(
      circle at 40% 40%,
      rgba(20, 54, 45, 0.8) 0%,
      rgba(14, 42, 35, 0.4) 50%,
      transparent 70%);
  top: -240px;
  left: -200px;
  animation-duration: 18s;
}
.orb-2[_ngcontent-%COMP%] {
  width: 560px;
  height: 560px;
  background:
    radial-gradient(
      circle at 60% 60%,
      rgba(46, 125, 107, 0.55) 0%,
      rgba(20, 54, 45, 0.28) 55%,
      transparent 70%);
  bottom: -180px;
  right: -130px;
  animation-duration: 14s;
  animation-delay: -7s;
}
.orb-3[_ngcontent-%COMP%] {
  width: 400px;
  height: 400px;
  background:
    radial-gradient(
      circle,
      rgba(10, 80, 60, 0.42) 0%,
      transparent 65%);
  top: 28%;
  left: 52%;
  animation-duration: 22s;
  animation-delay: -11s;
}
.orb-4[_ngcontent-%COMP%] {
  width: 300px;
  height: 300px;
  background:
    radial-gradient(
      circle,
      rgba(30, 100, 80, 0.32) 0%,
      transparent 70%);
  top: 12%;
  right: 28%;
  animation-duration: 16s;
  animation-delay: -4s;
}
@keyframes _ngcontent-%COMP%_orbDrift {
  0% {
    transform: translate(0, 0) scale(1);
  }
  33% {
    transform: translate(20px, -16px) scale(1.05);
  }
  66% {
    transform: translate(-14px, 22px) scale(0.97);
  }
  100% {
    transform: translate(24px, 10px) scale(1.07);
  }
}
.bg-dna[_ngcontent-%COMP%] {
  position: absolute;
  left: 0;
  top: 0;
  height: 100%;
  width: 120px;
  opacity: 0.45;
  overflow: visible;
}
.strand-a[_ngcontent-%COMP%], 
.strand-b[_ngcontent-%COMP%] {
  fill: none;
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-dasharray: 2400;
  stroke-dashoffset: 2400;
  animation: _ngcontent-%COMP%_dnaDraw 8s ease-in-out infinite;
}
.strand-a[_ngcontent-%COMP%] {
  stroke: rgba(46, 125, 107, 0.55);
  filter: drop-shadow(0 0 3px rgba(46, 125, 107, 0.5));
}
.strand-b[_ngcontent-%COMP%] {
  stroke: rgba(93, 212, 176, 0.32);
  animation-delay: -4s;
}
.rung[_ngcontent-%COMP%] {
  stroke: rgba(46, 125, 107, 0.22);
  stroke-width: 1;
  stroke-linecap: round;
  animation: _ngcontent-%COMP%_rungFade 8s ease-in-out infinite;
}
@keyframes _ngcontent-%COMP%_dnaDraw {
  0% {
    stroke-dashoffset: 2400;
    opacity: 0;
  }
  8% {
    opacity: 1;
  }
  65% {
    stroke-dashoffset: 0;
    opacity: 1;
  }
  80% {
    stroke-dashoffset: -200;
    opacity: 0.5;
  }
  100% {
    stroke-dashoffset: -600;
    opacity: 0;
  }
}
@keyframes _ngcontent-%COMP%_rungFade {
  0%, 10% {
    opacity: 0;
  }
  30% {
    opacity: 0.6;
  }
  70% {
    opacity: 0.6;
  }
  100% {
    opacity: 0;
  }
}
.bg-hex[_ngcontent-%COMP%] {
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='100'%3E%3Cpath d='M28 0 L56 14 L56 42 L28 56 L0 42 L0 14 Z' fill='none' stroke='rgba(46,125,107,0.06)' stroke-width='0.8'/%3E%3Cpath d='M28 56 L56 70 L56 98 L28 112 L0 98 L0 70 Z' fill='none' stroke='rgba(46,125,107,0.06)' stroke-width='0.8'/%3E%3C/svg%3E");
  background-size: 56px 100px;
}
.bg-spotlight[_ngcontent-%COMP%] {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 1000px;
  height: 700px;
  background:
    radial-gradient(
      ellipse at center,
      rgba(20, 54, 45, 0.22) 0%,
      rgba(46, 125, 107, 0.08) 40%,
      transparent 70%);
  border-radius: 50%;
  animation: _ngcontent-%COMP%_spotPulse 6s ease-in-out infinite alternate;
}
@keyframes _ngcontent-%COMP%_spotPulse {
  from {
    opacity: 0.7;
    transform: translate(-50%, -50%) scale(1);
  }
  to {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1.09);
  }
}
.bg-medical[_ngcontent-%COMP%] {
  position: absolute;
  inset: 0;
}
.med-icon[_ngcontent-%COMP%] {
  position: absolute;
  color: rgba(46, 125, 107, 0.2);
  animation: _ngcontent-%COMP%_floatMed linear infinite;
  line-height: 1;
}
.m1[_ngcontent-%COMP%] {
  top: 6%;
  left: 5%;
  font-size: 15px;
  animation-duration: 20s;
}
.m2[_ngcontent-%COMP%] {
  top: 15%;
  right: 7%;
  font-size: 24px;
  animation-duration: 27s;
  animation-delay: -9s;
  color: rgba(93, 212, 176, 0.14);
}
.m3[_ngcontent-%COMP%] {
  top: 55%;
  left: 3%;
  font-size: 13px;
  animation-duration: 19s;
  animation-delay: -5s;
}
.m4[_ngcontent-%COMP%] {
  bottom: 14%;
  left: 12%;
  font-size: 20px;
  animation-duration: 25s;
  animation-delay: -13s;
  color: rgba(248, 113, 113, 0.14);
}
.m5[_ngcontent-%COMP%] {
  bottom: 22%;
  right: 5%;
  font-size: 14px;
  animation-duration: 23s;
  animation-delay: -7s;
}
.m6[_ngcontent-%COMP%] {
  top: 38%;
  left: 2%;
  font-size: 22px;
  animation-duration: 32s;
  animation-delay: -16s;
  color: rgba(46, 125, 107, 0.13);
}
.m7[_ngcontent-%COMP%] {
  top: 72%;
  right: 4%;
  font-size: 19px;
  animation-duration: 29s;
  animation-delay: -21s;
  color: rgba(46, 125, 107, 0.11);
}
@keyframes _ngcontent-%COMP%_floatMed {
  0% {
    transform: translateY(0) rotate(0deg);
    opacity: 0.5;
  }
  20% {
    transform: translateY(-16px) rotate(6deg);
    opacity: 0.9;
  }
  45% {
    transform: translateY(-7px) rotate(-3deg);
    opacity: 0.65;
  }
  70% {
    transform: translateY(-22px) rotate(5deg);
    opacity: 0.85;
  }
  100% {
    transform: translateY(0) rotate(0deg);
    opacity: 0.5;
  }
}
.bg-ecg[_ngcontent-%COMP%] {
  position: absolute;
  bottom: 60px;
  left: 0;
  width: 100%;
  height: 120px;
  overflow: visible;
}
.ecg-path[_ngcontent-%COMP%] {
  fill: none;
  stroke: rgba(46, 125, 107, 0.55);
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
  filter: drop-shadow(0 0 4px rgba(46, 125, 107, 0.7)) drop-shadow(0 0 10px rgba(46, 125, 107, 0.35));
  stroke-dasharray: 2800;
  stroke-dashoffset: 2800;
  animation: _ngcontent-%COMP%_ecgDraw 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
@keyframes _ngcontent-%COMP%_ecgDraw {
  0% {
    stroke-dashoffset: 2800;
    opacity: 0;
  }
  5% {
    opacity: 1;
  }
  70% {
    stroke-dashoffset: 0;
    opacity: 1;
  }
  85% {
    stroke-dashoffset: -200;
    opacity: 0.6;
  }
  100% {
    stroke-dashoffset: -600;
    opacity: 0;
  }
}
.ecg-dot[_ngcontent-%COMP%] {
  fill: #6ee7c0;
  filter: drop-shadow(0 0 5px rgba(110, 231, 192, 0.9)) drop-shadow(0 0 12px rgba(46, 125, 107, 0.6));
  animation: _ngcontent-%COMP%_dotPulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
@keyframes _ngcontent-%COMP%_dotPulse {
  0% {
    opacity: 0;
  }
  5% {
    opacity: 1;
  }
  70% {
    opacity: 1;
  }
  85% {
    opacity: 0.5;
  }
  100% {
    opacity: 0;
  }
}
.bg-vignette[_ngcontent-%COMP%] {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(
      ellipse at 50% 50%,
      transparent 35%,
      rgba(2, 12, 16, 0.58) 100%);
  pointer-events: none;
}
.vc-card[_ngcontent-%COMP%] {
  position: relative;
  z-index: 10;
  width: 100%;
  max-width: 460px;
  margin: 24px;
  padding: 40px 40px 32px;
  background: rgba(8, 18, 28, 0.92);
  backdrop-filter: blur(24px);
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 24px;
  box-shadow:
    0 40px 80px rgba(0, 0, 0, 0.6),
    0 0 0 1px rgba(255, 255, 255, 0.05),
    inset 0 1px 0 rgba(255, 255, 255, 0.05);
  animation: _ngcontent-%COMP%_cardIn 0.65s cubic-bezier(0.2, 0.9, 0.4, 1.1) both;
}
@keyframes _ngcontent-%COMP%_cardIn {
  from {
    opacity: 0;
    transform: translateY(28px) scale(0.97);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
.card-top[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 28px;
}
.card-logo[_ngcontent-%COMP%] {
  width: 52px;
  height: 52px;
  flex-shrink: 0;
  border-radius: 14px;
  background:
    linear-gradient(
      135deg,
      rgba(46, 125, 107, 0.22),
      rgba(20, 54, 45, 0.4));
  border: 1px solid rgba(46, 125, 107, 0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  color: #6ee7c0;
  box-shadow: 0 0 0 1px rgba(46, 125, 107, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.06);
  animation: _ngcontent-%COMP%_logoGlow 4s ease-in-out infinite alternate;
}
@keyframes _ngcontent-%COMP%_logoGlow {
  from {
    box-shadow: 0 0 0 1px rgba(46, 125, 107, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.06);
  }
  to {
    box-shadow:
      0 0 0 1px rgba(46, 125, 107, 0.45),
      0 0 18px rgba(46, 125, 107, 0.22),
      inset 0 1px 0 rgba(255, 255, 255, 0.08);
  }
}
.card-top[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {
  font-size: 20px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.92);
  margin: 0 0 3px;
}
.card-top[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.3);
  margin: 0;
}
.vc-body[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 16px;
  animation: _ngcontent-%COMP%_fadeUp 0.4s ease both;
}
@keyframes _ngcontent-%COMP%_fadeUp {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.vc-icon-wrap[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 80px;
  height: 80px;
  border-radius: 50%;
  margin: 0 auto 4px;
  background: rgba(46, 125, 107, 0.1);
  border: 1px solid rgba(46, 125, 107, 0.25);
  color: #5dd4b0;
  font-size: 36px;
}
.vc-desc[_ngcontent-%COMP%] {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.45);
  text-align: center;
  margin: 0;
}
.vc-email[_ngcontent-%COMP%] {
  font-size: 15px;
  font-weight: 700;
  color: #6ee7c0;
  text-align: center;
  letter-spacing: 0.2px;
}
.vc-otp-label[_ngcontent-%COMP%] {
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.6px;
  color: rgba(255, 255, 255, 0.35);
  text-align: center;
}
.otp-group[_ngcontent-%COMP%] {
  display: flex;
  justify-content: center;
  gap: 10px;
}
.otp-input[_ngcontent-%COMP%] {
  width: 54px;
  height: 64px;
  text-align: center;
  font-size: 1.5rem;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.92);
  background: rgba(255, 255, 255, 0.04);
  border: 1.5px solid rgba(255, 255, 255, 0.1);
  border-radius: 14px;
  outline: none;
  transition:
    border-color 0.2s,
    background 0.2s,
    box-shadow 0.2s;
  caret-color: #6ee7c0;
}
.otp-input[_ngcontent-%COMP%]:focus {
  border-color: rgba(46, 125, 107, 0.7);
  background: rgba(46, 125, 107, 0.08);
  box-shadow: 0 0 0 3px rgba(46, 125, 107, 0.15), 0 0 12px rgba(46, 125, 107, 0.1);
}
.otp-input[_ngcontent-%COMP%]::placeholder {
  color: rgba(255, 255, 255, 0.15);
}
.vc-error-box[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 9px;
  background: rgba(220, 38, 38, 0.08);
  border: 1px solid rgba(220, 38, 38, 0.22);
  border-radius: 10px;
  padding: 11px 14px;
  font-size: 12.5px;
  color: #f87171;
}
.vc-error-box[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  font-size: 14px;
  flex-shrink: 0;
}
.vc-success-box[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 9px;
  background: rgba(52, 211, 153, 0.07);
  border: 1px solid rgba(52, 211, 153, 0.22);
  border-radius: 10px;
  padding: 11px 14px;
  font-size: 12.5px;
  color: #34d399;
}
.vc-success-box[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  font-size: 14px;
  flex-shrink: 0;
}
.vc-verifying[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.45);
}
.vc-steps[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 10px;
  background: rgba(46, 125, 107, 0.06);
  border: 1px solid rgba(46, 125, 107, 0.15);
  border-radius: 14px;
  padding: 16px 18px;
}
.vc-step[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 12.5px;
  color: rgba(255, 255, 255, 0.45);
}
.vc-step[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {
  color: rgba(255, 255, 255, 0.7);
}
.vc-step-num[_ngcontent-%COMP%] {
  width: 24px;
  height: 24px;
  flex-shrink: 0;
  border-radius: 50%;
  background: rgba(46, 125, 107, 0.2);
  border: 1px solid rgba(46, 125, 107, 0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 700;
  color: #5dd4b0;
}
.vc-note[_ngcontent-%COMP%] {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 11.5px;
  color: rgba(255, 255, 255, 0.28);
  line-height: 1.55;
}
.vc-note[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  color: rgba(46, 125, 107, 0.6);
  flex-shrink: 0;
  margin-top: 1px;
}
.btn-primary[_ngcontent-%COMP%] {
  width: 100%;
  height: 52px;
  background:
    linear-gradient(
      105deg,
      #14362D 0%,
      #2E7D6B 60%,
      #1a4a3a 100%);
  background-size: 200% 100%;
  background-position: 100% 0;
  color: white;
  border: none;
  border-radius: 13px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition:
    background-position 0.4s,
    transform 0.2s,
    box-shadow 0.25s;
  box-shadow: 0 4px 20px rgba(20, 54, 45, 0.55), 0 0 0 1px rgba(46, 125, 107, 0.3);
  letter-spacing: 0.2px;
}
.btn-primary[_ngcontent-%COMP%]:hover:not(:disabled) {
  background-position: 0 0;
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(20, 54, 45, 0.7), 0 0 0 1px rgba(46, 125, 107, 0.5);
}
.btn-primary[_ngcontent-%COMP%]:active:not(:disabled) {
  transform: translateY(0);
}
.btn-primary[_ngcontent-%COMP%]:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.btn-ghost[_ngcontent-%COMP%] {
  width: 100%;
  background: transparent;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  color: rgba(255, 255, 255, 0.3);
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
  padding: 10px;
  border-radius: 10px;
  transition: color 0.2s;
}
.btn-ghost[_ngcontent-%COMP%]:hover {
  color: rgba(110, 231, 192, 0.7);
}
.spin-ring[_ngcontent-%COMP%] {
  width: 17px;
  height: 17px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: _ngcontent-%COMP%_spin 0.65s linear infinite;
  display: inline-block;
  flex-shrink: 0;
}
.spin-ring-sm[_ngcontent-%COMP%] {
  width: 14px;
  height: 14px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: _ngcontent-%COMP%_spin 0.65s linear infinite;
  display: inline-block;
  flex-shrink: 0;
}
@keyframes _ngcontent-%COMP%_spin {
  to {
    transform: rotate(360deg);
  }
}
.vc-footer[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin-top: 24px;
  padding-top: 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  font-size: 10.5px;
  color: rgba(255, 255, 255, 0.18);
}
.vc-footer[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  font-size: 12px;
  color: rgba(46, 125, 107, 0.5);
}
@media (max-width: 480px) {
  .vc-card[_ngcontent-%COMP%] {
    padding: 32px 22px 26px;
    margin: 12px;
    border-radius: 20px;
  }
  .bg-dna[_ngcontent-%COMP%] {
    display: none;
  }
  .otp-group[_ngcontent-%COMP%] {
    gap: 7px;
  }
  .otp-input[_ngcontent-%COMP%] {
    width: 46px;
    height: 58px;
    font-size: 1.3rem;
  }
}
@media (max-height: 600px) {
  .vc-card[_ngcontent-%COMP%] {
    padding: 24px 28px;
  }
  .bg-ecg[_ngcontent-%COMP%] {
    display: none;
  }
}
/*# sourceMappingURL=verify-code.component.css.map */`] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(VerifyCodeComponent, [{
    type: Component,
    args: [{ selector: "app-verify-code", standalone: true, imports: [
      CommonModule,
      FormsModule,
      RouterModule
    ], template: `<div class="vc-page">

  <!-- \u2500\u2500 Background (identical to login) \u2500\u2500 -->
  <div class="vc-bg">
    <div class="bg-orb orb-1"></div>
    <div class="bg-orb orb-2"></div>
    <div class="bg-orb orb-3"></div>
    <div class="bg-orb orb-4"></div>

    <svg class="bg-dna" viewBox="0 0 200 800" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <g>
        <path class="strand-a" d="M30,0 C80,50 20,100 80,150 C140,200 80,250 80,300 C80,350 20,400 80,450 C140,500 80,550 30,600 C80,650 140,700 80,750 C20,800 80,850 30,900"/>
        <path class="strand-b" d="M70,0 C20,50 80,100 20,150 C-40,200 20,250 20,300 C20,350 80,400 20,450 C-40,500 20,550 70,600 C20,650 -40,700 20,750 C80,800 20,850 70,900"/>
        <line class="rung" x1="30" y1="0"   x2="70" y2="0"/>
        <line class="rung" x1="80" y1="75"  x2="20" y2="75"/>
        <line class="rung" x1="30" y1="150" x2="70" y2="150"/>
        <line class="rung" x1="80" y1="225" x2="20" y2="225"/>
        <line class="rung" x1="30" y1="300" x2="70" y2="300"/>
        <line class="rung" x1="80" y1="375" x2="20" y2="375"/>
        <line class="rung" x1="30" y1="450" x2="70" y2="450"/>
        <line class="rung" x1="80" y1="525" x2="20" y2="525"/>
        <line class="rung" x1="30" y1="600" x2="70" y2="600"/>
        <line class="rung" x1="80" y1="675" x2="20" y2="675"/>
        <line class="rung" x1="30" y1="750" x2="70" y2="750"/>
      </g>
    </svg>

    <div class="bg-hex"></div>
    <div class="bg-spotlight"></div>

    <div class="bg-medical">
      <span class="med-icon m1"><i class="bi bi-envelope-check-fill"></i></span>
      <span class="med-icon m2"><i class="bi bi-shield-lock-fill"></i></span>
      <span class="med-icon m3"><i class="bi bi-heart-pulse-fill"></i></span>
      <span class="med-icon m4"><i class="bi bi-person-badge-fill"></i></span>
      <span class="med-icon m5"><i class="bi bi-hospital-fill"></i></span>
      <span class="med-icon m6"><i class="bi bi-plus-circle-fill"></i></span>
      <span class="med-icon m7"><i class="bi bi-heart-fill"></i></span>
    </div>

    <svg class="bg-ecg" viewBox="0 0 1440 120" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <path class="ecg-path" d="
        M-60,60 L120,60 L148,60 L162,30 L176,90 L190,8 L204,90 L218,60 L400,60
        L428,60 L442,30 L456,90 L470,8 L484,90 L498,60 L680,60
        L708,60 L722,30 L736,90 L750,8 L764,90 L778,60 L960,60
        L988,60 L1002,30 L1016,90 L1030,8 L1044,90 L1058,60 L1240,60
        L1268,60 L1282,30 L1296,90 L1310,8 L1324,90 L1338,60 L1500,60
      "/>
      <circle class="ecg-dot" cx="0" cy="60" r="4"/>
    </svg>

    <div class="bg-vignette"></div>
  </div>

  <!-- \u2500\u2500 Card \u2500\u2500 -->
  <div class="vc-card">

    <!-- Card top -->
    <div class="card-top">
      <div class="card-logo">
        <i class="bi bi-envelope-check-fill"></i>
      </div>
      <div>
        <h2>Check Your Inbox</h2>
        <p>Enter the 6-digit code we sent you</p>
      </div>
    </div>

    <!-- Body -->
    <div class="vc-body">

      <!-- Icon -->
      <div class="vc-icon-wrap">
        <i class="bi bi-envelope-paper-heart-fill"></i>
      </div>

      <!-- Description -->
      <p class="vc-desc">We sent a verification code to</p>
      <div class="vc-email">{{ registeredEmail }}</div>

      <!-- OTP label -->
      <div class="vc-otp-label">Enter Verification Code</div>

      <!-- OTP inputs -->
      <div class="otp-group">
        <input
          *ngFor="let box of otpArray; let i = index"
          #otpInput
          type="text"
          inputmode="numeric"
          maxlength="1"
          autocomplete="one-time-code"
          class="otp-input"
          [(ngModel)]="otp[i]"
          (input)="onOtpInput($event, i)"
          (keydown)="onOtpKeydown($event, i)"
          (paste)="onPaste($event)"
        />
      </div>

      <!-- Error -->
      <div class="vc-error-box" *ngIf="errorMessage">
        <i class="bi bi-exclamation-triangle-fill"></i>
        <span>{{ errorMessage }}</span>
      </div>

      <!-- Success -->
      <div class="vc-success-box" *ngIf="successMessage">
        <i class="bi bi-check-circle-fill"></i>
        <span>{{ successMessage }}</span>
      </div>

      <!-- Verifying spinner -->
      <div class="vc-verifying" *ngIf="isVerifying">
        <span class="spin-ring"></span>
        <span>Verifying code\u2026</span>
      </div>

      <!-- Steps -->
      <div class="vc-steps">
        <div class="vc-step">
          <div class="vc-step-num">1</div>
          <span>Open your email inbox</span>
        </div>
        <div class="vc-step">
          <div class="vc-step-num">2</div>
          <span>Find the email from <strong>PMS Portal</strong></span>
        </div>
        <div class="vc-step">
          <div class="vc-step-num">3</div>
          <span>Enter the <strong>6-digit code</strong> above</span>
        </div>
      </div>

      <!-- Spam note -->
      <div class="vc-note">
        <i class="bi bi-info-circle-fill"></i>
        <span>Check your spam or junk folder if you don't see it within a few minutes.</span>
      </div>

      <!-- Resend button -->
      <button class="btn-primary" [disabled]="countdown > 0 || isResending" (click)="resendCode()">
        <span class="spin-ring-sm" *ngIf="isResending"></span>
        <i class="bi bi-arrow-repeat" *ngIf="!isResending"></i>
        <span *ngIf="countdown > 0">Resend Code in {{ countdown }}s</span>
        <span *ngIf="countdown <= 0">Resend Verification Code</span>
      </button>

      <!-- Change email -->
      <button class="btn-ghost" (click)="changeEmail()">
        <i class="bi bi-arrow-left"></i>
        Change Email Address
      </button>

    </div>

    <!-- Footer -->
    <div class="vc-footer">
      <i class="bi bi-shield-lock-fill"></i>
      &copy; {{ currentYear }} Pampanga Medical Society
    </div>

  </div>
</div>
`, styles: [`@charset "UTF-8";

/* src/app/core/auth/verify-code/verify-code.component.scss */
:host {
  display: block;
  height: 100vh;
  width: 100%;
}
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
.vc-page {
  position: relative;
  min-height: 100vh;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #020c10;
  overflow: hidden;
  font-family:
    "Inter",
    system-ui,
    sans-serif;
}
.vc-bg {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
}
.bg-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(100px);
  animation: orbDrift linear infinite alternate;
  will-change: transform;
}
.orb-1 {
  width: 720px;
  height: 720px;
  background:
    radial-gradient(
      circle at 40% 40%,
      rgba(20, 54, 45, 0.8) 0%,
      rgba(14, 42, 35, 0.4) 50%,
      transparent 70%);
  top: -240px;
  left: -200px;
  animation-duration: 18s;
}
.orb-2 {
  width: 560px;
  height: 560px;
  background:
    radial-gradient(
      circle at 60% 60%,
      rgba(46, 125, 107, 0.55) 0%,
      rgba(20, 54, 45, 0.28) 55%,
      transparent 70%);
  bottom: -180px;
  right: -130px;
  animation-duration: 14s;
  animation-delay: -7s;
}
.orb-3 {
  width: 400px;
  height: 400px;
  background:
    radial-gradient(
      circle,
      rgba(10, 80, 60, 0.42) 0%,
      transparent 65%);
  top: 28%;
  left: 52%;
  animation-duration: 22s;
  animation-delay: -11s;
}
.orb-4 {
  width: 300px;
  height: 300px;
  background:
    radial-gradient(
      circle,
      rgba(30, 100, 80, 0.32) 0%,
      transparent 70%);
  top: 12%;
  right: 28%;
  animation-duration: 16s;
  animation-delay: -4s;
}
@keyframes orbDrift {
  0% {
    transform: translate(0, 0) scale(1);
  }
  33% {
    transform: translate(20px, -16px) scale(1.05);
  }
  66% {
    transform: translate(-14px, 22px) scale(0.97);
  }
  100% {
    transform: translate(24px, 10px) scale(1.07);
  }
}
.bg-dna {
  position: absolute;
  left: 0;
  top: 0;
  height: 100%;
  width: 120px;
  opacity: 0.45;
  overflow: visible;
}
.strand-a,
.strand-b {
  fill: none;
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-dasharray: 2400;
  stroke-dashoffset: 2400;
  animation: dnaDraw 8s ease-in-out infinite;
}
.strand-a {
  stroke: rgba(46, 125, 107, 0.55);
  filter: drop-shadow(0 0 3px rgba(46, 125, 107, 0.5));
}
.strand-b {
  stroke: rgba(93, 212, 176, 0.32);
  animation-delay: -4s;
}
.rung {
  stroke: rgba(46, 125, 107, 0.22);
  stroke-width: 1;
  stroke-linecap: round;
  animation: rungFade 8s ease-in-out infinite;
}
@keyframes dnaDraw {
  0% {
    stroke-dashoffset: 2400;
    opacity: 0;
  }
  8% {
    opacity: 1;
  }
  65% {
    stroke-dashoffset: 0;
    opacity: 1;
  }
  80% {
    stroke-dashoffset: -200;
    opacity: 0.5;
  }
  100% {
    stroke-dashoffset: -600;
    opacity: 0;
  }
}
@keyframes rungFade {
  0%, 10% {
    opacity: 0;
  }
  30% {
    opacity: 0.6;
  }
  70% {
    opacity: 0.6;
  }
  100% {
    opacity: 0;
  }
}
.bg-hex {
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='100'%3E%3Cpath d='M28 0 L56 14 L56 42 L28 56 L0 42 L0 14 Z' fill='none' stroke='rgba(46,125,107,0.06)' stroke-width='0.8'/%3E%3Cpath d='M28 56 L56 70 L56 98 L28 112 L0 98 L0 70 Z' fill='none' stroke='rgba(46,125,107,0.06)' stroke-width='0.8'/%3E%3C/svg%3E");
  background-size: 56px 100px;
}
.bg-spotlight {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 1000px;
  height: 700px;
  background:
    radial-gradient(
      ellipse at center,
      rgba(20, 54, 45, 0.22) 0%,
      rgba(46, 125, 107, 0.08) 40%,
      transparent 70%);
  border-radius: 50%;
  animation: spotPulse 6s ease-in-out infinite alternate;
}
@keyframes spotPulse {
  from {
    opacity: 0.7;
    transform: translate(-50%, -50%) scale(1);
  }
  to {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1.09);
  }
}
.bg-medical {
  position: absolute;
  inset: 0;
}
.med-icon {
  position: absolute;
  color: rgba(46, 125, 107, 0.2);
  animation: floatMed linear infinite;
  line-height: 1;
}
.m1 {
  top: 6%;
  left: 5%;
  font-size: 15px;
  animation-duration: 20s;
}
.m2 {
  top: 15%;
  right: 7%;
  font-size: 24px;
  animation-duration: 27s;
  animation-delay: -9s;
  color: rgba(93, 212, 176, 0.14);
}
.m3 {
  top: 55%;
  left: 3%;
  font-size: 13px;
  animation-duration: 19s;
  animation-delay: -5s;
}
.m4 {
  bottom: 14%;
  left: 12%;
  font-size: 20px;
  animation-duration: 25s;
  animation-delay: -13s;
  color: rgba(248, 113, 113, 0.14);
}
.m5 {
  bottom: 22%;
  right: 5%;
  font-size: 14px;
  animation-duration: 23s;
  animation-delay: -7s;
}
.m6 {
  top: 38%;
  left: 2%;
  font-size: 22px;
  animation-duration: 32s;
  animation-delay: -16s;
  color: rgba(46, 125, 107, 0.13);
}
.m7 {
  top: 72%;
  right: 4%;
  font-size: 19px;
  animation-duration: 29s;
  animation-delay: -21s;
  color: rgba(46, 125, 107, 0.11);
}
@keyframes floatMed {
  0% {
    transform: translateY(0) rotate(0deg);
    opacity: 0.5;
  }
  20% {
    transform: translateY(-16px) rotate(6deg);
    opacity: 0.9;
  }
  45% {
    transform: translateY(-7px) rotate(-3deg);
    opacity: 0.65;
  }
  70% {
    transform: translateY(-22px) rotate(5deg);
    opacity: 0.85;
  }
  100% {
    transform: translateY(0) rotate(0deg);
    opacity: 0.5;
  }
}
.bg-ecg {
  position: absolute;
  bottom: 60px;
  left: 0;
  width: 100%;
  height: 120px;
  overflow: visible;
}
.ecg-path {
  fill: none;
  stroke: rgba(46, 125, 107, 0.55);
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
  filter: drop-shadow(0 0 4px rgba(46, 125, 107, 0.7)) drop-shadow(0 0 10px rgba(46, 125, 107, 0.35));
  stroke-dasharray: 2800;
  stroke-dashoffset: 2800;
  animation: ecgDraw 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
@keyframes ecgDraw {
  0% {
    stroke-dashoffset: 2800;
    opacity: 0;
  }
  5% {
    opacity: 1;
  }
  70% {
    stroke-dashoffset: 0;
    opacity: 1;
  }
  85% {
    stroke-dashoffset: -200;
    opacity: 0.6;
  }
  100% {
    stroke-dashoffset: -600;
    opacity: 0;
  }
}
.ecg-dot {
  fill: #6ee7c0;
  filter: drop-shadow(0 0 5px rgba(110, 231, 192, 0.9)) drop-shadow(0 0 12px rgba(46, 125, 107, 0.6));
  animation: dotPulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
@keyframes dotPulse {
  0% {
    opacity: 0;
  }
  5% {
    opacity: 1;
  }
  70% {
    opacity: 1;
  }
  85% {
    opacity: 0.5;
  }
  100% {
    opacity: 0;
  }
}
.bg-vignette {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(
      ellipse at 50% 50%,
      transparent 35%,
      rgba(2, 12, 16, 0.58) 100%);
  pointer-events: none;
}
.vc-card {
  position: relative;
  z-index: 10;
  width: 100%;
  max-width: 460px;
  margin: 24px;
  padding: 40px 40px 32px;
  background: rgba(8, 18, 28, 0.92);
  backdrop-filter: blur(24px);
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 24px;
  box-shadow:
    0 40px 80px rgba(0, 0, 0, 0.6),
    0 0 0 1px rgba(255, 255, 255, 0.05),
    inset 0 1px 0 rgba(255, 255, 255, 0.05);
  animation: cardIn 0.65s cubic-bezier(0.2, 0.9, 0.4, 1.1) both;
}
@keyframes cardIn {
  from {
    opacity: 0;
    transform: translateY(28px) scale(0.97);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
.card-top {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 28px;
}
.card-logo {
  width: 52px;
  height: 52px;
  flex-shrink: 0;
  border-radius: 14px;
  background:
    linear-gradient(
      135deg,
      rgba(46, 125, 107, 0.22),
      rgba(20, 54, 45, 0.4));
  border: 1px solid rgba(46, 125, 107, 0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  color: #6ee7c0;
  box-shadow: 0 0 0 1px rgba(46, 125, 107, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.06);
  animation: logoGlow 4s ease-in-out infinite alternate;
}
@keyframes logoGlow {
  from {
    box-shadow: 0 0 0 1px rgba(46, 125, 107, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.06);
  }
  to {
    box-shadow:
      0 0 0 1px rgba(46, 125, 107, 0.45),
      0 0 18px rgba(46, 125, 107, 0.22),
      inset 0 1px 0 rgba(255, 255, 255, 0.08);
  }
}
.card-top h2 {
  font-size: 20px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.92);
  margin: 0 0 3px;
}
.card-top p {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.3);
  margin: 0;
}
.vc-body {
  display: flex;
  flex-direction: column;
  gap: 16px;
  animation: fadeUp 0.4s ease both;
}
@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.vc-icon-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 80px;
  height: 80px;
  border-radius: 50%;
  margin: 0 auto 4px;
  background: rgba(46, 125, 107, 0.1);
  border: 1px solid rgba(46, 125, 107, 0.25);
  color: #5dd4b0;
  font-size: 36px;
}
.vc-desc {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.45);
  text-align: center;
  margin: 0;
}
.vc-email {
  font-size: 15px;
  font-weight: 700;
  color: #6ee7c0;
  text-align: center;
  letter-spacing: 0.2px;
}
.vc-otp-label {
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.6px;
  color: rgba(255, 255, 255, 0.35);
  text-align: center;
}
.otp-group {
  display: flex;
  justify-content: center;
  gap: 10px;
}
.otp-input {
  width: 54px;
  height: 64px;
  text-align: center;
  font-size: 1.5rem;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.92);
  background: rgba(255, 255, 255, 0.04);
  border: 1.5px solid rgba(255, 255, 255, 0.1);
  border-radius: 14px;
  outline: none;
  transition:
    border-color 0.2s,
    background 0.2s,
    box-shadow 0.2s;
  caret-color: #6ee7c0;
}
.otp-input:focus {
  border-color: rgba(46, 125, 107, 0.7);
  background: rgba(46, 125, 107, 0.08);
  box-shadow: 0 0 0 3px rgba(46, 125, 107, 0.15), 0 0 12px rgba(46, 125, 107, 0.1);
}
.otp-input::placeholder {
  color: rgba(255, 255, 255, 0.15);
}
.vc-error-box {
  display: flex;
  align-items: center;
  gap: 9px;
  background: rgba(220, 38, 38, 0.08);
  border: 1px solid rgba(220, 38, 38, 0.22);
  border-radius: 10px;
  padding: 11px 14px;
  font-size: 12.5px;
  color: #f87171;
}
.vc-error-box i {
  font-size: 14px;
  flex-shrink: 0;
}
.vc-success-box {
  display: flex;
  align-items: center;
  gap: 9px;
  background: rgba(52, 211, 153, 0.07);
  border: 1px solid rgba(52, 211, 153, 0.22);
  border-radius: 10px;
  padding: 11px 14px;
  font-size: 12.5px;
  color: #34d399;
}
.vc-success-box i {
  font-size: 14px;
  flex-shrink: 0;
}
.vc-verifying {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.45);
}
.vc-steps {
  display: flex;
  flex-direction: column;
  gap: 10px;
  background: rgba(46, 125, 107, 0.06);
  border: 1px solid rgba(46, 125, 107, 0.15);
  border-radius: 14px;
  padding: 16px 18px;
}
.vc-step {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 12.5px;
  color: rgba(255, 255, 255, 0.45);
}
.vc-step strong {
  color: rgba(255, 255, 255, 0.7);
}
.vc-step-num {
  width: 24px;
  height: 24px;
  flex-shrink: 0;
  border-radius: 50%;
  background: rgba(46, 125, 107, 0.2);
  border: 1px solid rgba(46, 125, 107, 0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 700;
  color: #5dd4b0;
}
.vc-note {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 11.5px;
  color: rgba(255, 255, 255, 0.28);
  line-height: 1.55;
}
.vc-note i {
  color: rgba(46, 125, 107, 0.6);
  flex-shrink: 0;
  margin-top: 1px;
}
.btn-primary {
  width: 100%;
  height: 52px;
  background:
    linear-gradient(
      105deg,
      #14362D 0%,
      #2E7D6B 60%,
      #1a4a3a 100%);
  background-size: 200% 100%;
  background-position: 100% 0;
  color: white;
  border: none;
  border-radius: 13px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition:
    background-position 0.4s,
    transform 0.2s,
    box-shadow 0.25s;
  box-shadow: 0 4px 20px rgba(20, 54, 45, 0.55), 0 0 0 1px rgba(46, 125, 107, 0.3);
  letter-spacing: 0.2px;
}
.btn-primary:hover:not(:disabled) {
  background-position: 0 0;
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(20, 54, 45, 0.7), 0 0 0 1px rgba(46, 125, 107, 0.5);
}
.btn-primary:active:not(:disabled) {
  transform: translateY(0);
}
.btn-primary:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.btn-ghost {
  width: 100%;
  background: transparent;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  color: rgba(255, 255, 255, 0.3);
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
  padding: 10px;
  border-radius: 10px;
  transition: color 0.2s;
}
.btn-ghost:hover {
  color: rgba(110, 231, 192, 0.7);
}
.spin-ring {
  width: 17px;
  height: 17px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.65s linear infinite;
  display: inline-block;
  flex-shrink: 0;
}
.spin-ring-sm {
  width: 14px;
  height: 14px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.65s linear infinite;
  display: inline-block;
  flex-shrink: 0;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
.vc-footer {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin-top: 24px;
  padding-top: 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  font-size: 10.5px;
  color: rgba(255, 255, 255, 0.18);
}
.vc-footer i {
  font-size: 12px;
  color: rgba(46, 125, 107, 0.5);
}
@media (max-width: 480px) {
  .vc-card {
    padding: 32px 22px 26px;
    margin: 12px;
    border-radius: 20px;
  }
  .bg-dna {
    display: none;
  }
  .otp-group {
    gap: 7px;
  }
  .otp-input {
    width: 46px;
    height: 58px;
    font-size: 1.3rem;
  }
}
@media (max-height: 600px) {
  .vc-card {
    padding: 24px 28px;
  }
  .bg-ecg {
    display: none;
  }
}
/*# sourceMappingURL=verify-code.component.css.map */
`] }]
  }], () => [{ type: ActivatedRoute }, { type: Router }, { type: HttpClient }], { otpInputs: [{
    type: ViewChildren,
    args: ["otpInput"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(VerifyCodeComponent, { className: "VerifyCodeComponent", filePath: "app/core/auth/verify-code/verify-code.component.ts", lineNumber: 19 });
})();
export {
  VerifyCodeComponent
};
//# sourceMappingURL=chunk-4EI6T6UV.js.map
