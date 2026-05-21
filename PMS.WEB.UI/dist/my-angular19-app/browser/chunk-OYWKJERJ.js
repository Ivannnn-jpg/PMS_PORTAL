import {
  RouterLink,
  RouterModule
} from "./chunk-P42OOR57.js";
import {
  DefaultValueAccessor,
  EmailValidator,
  FormsModule,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  RequiredValidator,
  ɵNgNoValidate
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
  NgIf,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-NHDL425O.js";
import "./chunk-YP43Q66R.js";

// src/app/core/auth/forgot-password/forgot-password.component.ts
var _c0 = () => ["/auth/reset-password"];
var _c1 = (a0) => ({ token: a0 });
function ForgotPasswordComponent_div_51_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 59)(1, "div", 60);
    \u0275\u0275element(2, "i", 61);
    \u0275\u0275text(3, " DEV MODE");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p");
    \u0275\u0275text(5, "No email server configured. Use this token to reset:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "code");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "a", 62);
    \u0275\u0275element(9, "i", 63);
    \u0275\u0275text(10, " Reset Password Now ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r0.devToken);
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(3, _c0))("queryParams", \u0275\u0275pureFunction1(4, _c1, ctx_r0.devToken));
  }
}
function ForgotPasswordComponent_div_51_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 53)(1, "div", 54);
    \u0275\u0275element(2, "i", 55);
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "If ");
    \u0275\u0275elementStart(5, "strong");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275text(7, " is registered, a password reset link has been sent to your inbox.");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(8, ForgotPasswordComponent_div_51_div_8_Template, 11, 6, "div", 56);
    \u0275\u0275elementStart(9, "a", 57);
    \u0275\u0275element(10, "i", 58);
    \u0275\u0275text(11, " Back to Sign In ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r0.email);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r0.devToken);
  }
}
function ForgotPasswordComponent_form_52_div_10_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Email is required");
    \u0275\u0275elementEnd();
  }
}
function ForgotPasswordComponent_form_52_div_10_span_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Enter a valid email address");
    \u0275\u0275elementEnd();
  }
}
function ForgotPasswordComponent_form_52_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 76);
    \u0275\u0275element(1, "i", 77);
    \u0275\u0275template(2, ForgotPasswordComponent_form_52_div_10_span_2_Template, 2, 0, "span", 78)(3, ForgotPasswordComponent_form_52_div_10_span_3_Template, 2, 0, "span", 78);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const emailField_r3 = \u0275\u0275reference(8);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", emailField_r3.errors == null ? null : emailField_r3.errors["required"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", emailField_r3.errors == null ? null : emailField_r3.errors["email"]);
  }
}
function ForgotPasswordComponent_form_52_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 79);
    \u0275\u0275element(1, "i", 80);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.errorMessage);
  }
}
function ForgotPasswordComponent_form_52_span_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 81);
  }
}
function ForgotPasswordComponent_form_52_i_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 82);
  }
}
function ForgotPasswordComponent_form_52_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 64, 0);
    \u0275\u0275listener("ngSubmit", function ForgotPasswordComponent_form_52_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onSubmit());
    });
    \u0275\u0275elementStart(2, "div", 65)(3, "label", 66);
    \u0275\u0275element(4, "i", 67);
    \u0275\u0275text(5, " Email Address");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 68)(7, "input", 69, 1);
    \u0275\u0275twoWayListener("ngModelChange", function ForgotPasswordComponent_form_52_Template_input_ngModelChange_7_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.email, $event) || (ctx_r0.email = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(9, "i", 70);
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, ForgotPasswordComponent_form_52_div_10_Template, 4, 2, "div", 71);
    \u0275\u0275elementEnd();
    \u0275\u0275template(11, ForgotPasswordComponent_form_52_div_11_Template, 4, 1, "div", 72);
    \u0275\u0275elementStart(12, "button", 73);
    \u0275\u0275template(13, ForgotPasswordComponent_form_52_span_13_Template, 1, 0, "span", 74)(14, ForgotPasswordComponent_form_52_i_14_Template, 1, 0, "i", 75);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const fpForm_r4 = \u0275\u0275reference(1);
    const emailField_r3 = \u0275\u0275reference(8);
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.email);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", emailField_r3.invalid && emailField_r3.touched);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.errorMessage);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", fpForm_r4.invalid || ctx_r0.isLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.isLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.isLoading);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.isLoading ? "Sending\u2026" : "Send Reset Link", " ");
  }
}
function ForgotPasswordComponent_div_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 83);
    \u0275\u0275text(1, " Remembered your password? ");
    \u0275\u0275elementStart(2, "a", 84);
    \u0275\u0275text(3, "Sign in");
    \u0275\u0275elementEnd()();
  }
}
var ForgotPasswordComponent = class _ForgotPasswordComponent {
  http;
  email = "";
  isLoading = false;
  sent = false;
  devToken = "";
  // shown in dev mode so you can test without email server
  errorMessage = "";
  currentYear = (/* @__PURE__ */ new Date()).getFullYear();
  constructor(http) {
    this.http = http;
  }
  onSubmit() {
    if (!this.email || this.isLoading)
      return;
    this.isLoading = true;
    this.errorMessage = "";
    this.http.post(`${environment.apiUrl}/auth/forgot-password`, { email: this.email }).subscribe({
      next: (res) => {
        this.sent = true;
        this.isLoading = false;
        if (res.dev_token)
          this.devToken = res.dev_token;
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error?.message || "Something went wrong. Please try again.";
      }
    });
  }
  static \u0275fac = function ForgotPasswordComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ForgotPasswordComponent)(\u0275\u0275directiveInject(HttpClient));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ForgotPasswordComponent, selectors: [["app-forgot-password"]], decls: 57, vars: 10, consts: [["fpForm", "ngForm"], ["emailField", "ngModel"], [1, "fp-page"], [1, "fp-bg"], [1, "bg-orb", "orb-1"], [1, "bg-orb", "orb-2"], [1, "bg-orb", "orb-3"], [1, "bg-orb", "orb-4"], ["viewBox", "0 0 200 800", "preserveAspectRatio", "xMidYMid slice", "xmlns", "http://www.w3.org/2000/svg", 1, "bg-dna"], [1, "dna-strand"], ["d", "M30,0 C80,50 20,100 80,150 C140,200 80,250 80,300 C80,350 20,400 80,450 C140,500 80,550 30,600 C80,650 140,700 80,750 C20,800 80,850 30,900", 1, "strand-a"], ["d", "M70,0 C20,50 80,100 20,150 C-40,200 20,250 20,300 C20,350 80,400 20,450 C-40,500 20,550 70,600 C20,650 -40,700 20,750 C80,800 20,850 70,900", 1, "strand-b"], ["x1", "30", "y1", "0", "x2", "70", "y2", "0", 1, "rung"], ["x1", "80", "y1", "75", "x2", "20", "y2", "75", 1, "rung"], ["x1", "30", "y1", "150", "x2", "70", "y2", "150", 1, "rung"], ["x1", "80", "y1", "225", "x2", "20", "y2", "225", 1, "rung"], ["x1", "30", "y1", "300", "x2", "70", "y2", "300", 1, "rung"], ["x1", "80", "y1", "375", "x2", "20", "y2", "375", 1, "rung"], ["x1", "30", "y1", "450", "x2", "70", "y2", "450", 1, "rung"], ["x1", "80", "y1", "525", "x2", "20", "y2", "525", 1, "rung"], ["x1", "30", "y1", "600", "x2", "70", "y2", "600", 1, "rung"], ["x1", "80", "y1", "675", "x2", "20", "y2", "675", 1, "rung"], ["x1", "30", "y1", "750", "x2", "70", "y2", "750", 1, "rung"], [1, "bg-hex"], [1, "bg-spotlight"], [1, "bg-medical"], [1, "med-icon", "m1"], [1, "bi", "bi-heart-pulse-fill"], [1, "med-icon", "m2"], [1, "bi", "bi-capsule"], [1, "med-icon", "m3"], [1, "bi", "bi-activity"], [1, "med-icon", "m4"], [1, "bi", "bi-heart-fill"], [1, "med-icon", "m5"], [1, "bi", "bi-bandaid-fill"], [1, "med-icon", "m6"], [1, "bi", "bi-thermometer-half"], [1, "med-icon", "m7"], [1, "bi", "bi-plus-circle-fill"], ["viewBox", "0 0 1440 120", "preserveAspectRatio", "none", "xmlns", "http://www.w3.org/2000/svg", 1, "bg-ecg"], ["d", "\n        M-60,60 L120,60 L148,60 L162,30 L176,90 L190,8 L204,90 L218,60 L400,60\n        L428,60 L442,30 L456,90 L470,8 L484,90 L498,60 L680,60\n        L708,60 L722,30 L736,90 L750,8 L764,90 L778,60 L960,60\n        L988,60 L1002,30 L1016,90 L1030,8 L1044,90 L1058,60 L1240,60\n        L1268,60 L1282,30 L1296,90 L1310,8 L1324,90 L1338,60 L1500,60\n      ", 1, "ecg-path"], ["cx", "0", "cy", "60", "r", "4", 1, "ecg-dot"], [1, "bg-vignette"], [1, "fp-card"], [1, "card-top"], [1, "card-logo"], [1, "bi"], ["class", "success-state", 4, "ngIf"], [3, "ngSubmit", 4, "ngIf"], ["class", "form-register", 4, "ngIf"], [1, "card-footer-note"], [1, "bi", "bi-shield-lock-fill"], [1, "success-state"], [1, "success-inner"], [1, "bi", "bi-envelope-check-fill", "success-icon"], ["class", "dev-token", 4, "ngIf"], ["routerLink", "/auth/login", 1, "btn-back"], [1, "bi", "bi-arrow-left"], [1, "dev-token"], [1, "dev-badge"], [1, "bi", "bi-code-slash"], [1, "btn-reset-now", 3, "routerLink", "queryParams"], [1, "bi", "bi-key-fill"], [3, "ngSubmit"], [1, "form-group"], ["for", "email"], [1, "bi", "bi-envelope-fill"], [1, "input-wrap"], ["id", "email", "type", "email", "name", "email", "required", "", "email", "", "autofocus", "", "placeholder", "doctor@example.com", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "bi", "bi-person-circle", "input-icon"], ["class", "field-error", 4, "ngIf"], ["class", "alert-error", 4, "ngIf"], ["type", "submit", 1, "btn-signin", 3, "disabled"], ["class", "btn-spinner", 4, "ngIf"], ["class", "bi bi-send-fill", 4, "ngIf"], [1, "field-error"], [1, "bi", "bi-exclamation-circle-fill"], [4, "ngIf"], [1, "alert-error"], [1, "bi", "bi-exclamation-triangle-fill"], [1, "btn-spinner"], [1, "bi", "bi-send-fill"], [1, "form-register"], ["routerLink", "/auth/login"]], template: function ForgotPasswordComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 2)(1, "div", 3);
      \u0275\u0275element(2, "div", 4)(3, "div", 5)(4, "div", 6)(5, "div", 7);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(6, "svg", 8)(7, "g", 9);
      \u0275\u0275element(8, "path", 10)(9, "path", 11)(10, "line", 12)(11, "line", 13)(12, "line", 14)(13, "line", 15)(14, "line", 16)(15, "line", 17)(16, "line", 18)(17, "line", 19)(18, "line", 20)(19, "line", 21)(20, "line", 22);
      \u0275\u0275elementEnd()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275element(21, "div", 23)(22, "div", 24);
      \u0275\u0275elementStart(23, "div", 25)(24, "span", 26);
      \u0275\u0275element(25, "i", 27);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "span", 28);
      \u0275\u0275element(27, "i", 29);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "span", 30);
      \u0275\u0275element(29, "i", 31);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "span", 32);
      \u0275\u0275element(31, "i", 33);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(32, "span", 34);
      \u0275\u0275element(33, "i", 35);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(34, "span", 36);
      \u0275\u0275element(35, "i", 37);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(36, "span", 38);
      \u0275\u0275element(37, "i", 39);
      \u0275\u0275elementEnd()();
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(38, "svg", 40);
      \u0275\u0275element(39, "path", 41)(40, "circle", 42);
      \u0275\u0275elementEnd();
      \u0275\u0275namespaceHTML();
      \u0275\u0275element(41, "div", 43);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(42, "div", 44)(43, "div", 45)(44, "div", 46);
      \u0275\u0275element(45, "i", 47);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(46, "div")(47, "h2");
      \u0275\u0275text(48);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(49, "p");
      \u0275\u0275text(50);
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(51, ForgotPasswordComponent_div_51_Template, 12, 2, "div", 48)(52, ForgotPasswordComponent_form_52_Template, 16, 7, "form", 49)(53, ForgotPasswordComponent_div_53_Template, 4, 0, "div", 50);
      \u0275\u0275elementStart(54, "div", 51);
      \u0275\u0275element(55, "i", 52);
      \u0275\u0275text(56);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(45);
      \u0275\u0275classProp("bi-envelope-check-fill", ctx.sent)("bi-shield-lock-fill", !ctx.sent);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(ctx.sent ? "Email Sent!" : "Forgot Password?");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.sent ? "Check your inbox for the reset link" : "Enter your email to receive a reset link");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.sent);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.sent);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.sent);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" \xA9 ", ctx.currentYear, " Pampanga Medical Society ");
    }
  }, dependencies: [CommonModule, NgIf, FormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, EmailValidator, NgModel, NgForm, RouterModule, RouterLink], styles: [`@charset "UTF-8";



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
.fp-page[_ngcontent-%COMP%] {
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
.fp-bg[_ngcontent-%COMP%] {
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
  animation: _ngcontent-%COMP%_dnaFloat 8s ease-in-out infinite alternate;
}
.strand-a[_ngcontent-%COMP%] {
  stroke: rgba(46, 125, 107, 0.55);
}
.strand-b[_ngcontent-%COMP%] {
  stroke: rgba(20, 54, 45, 0.7);
  animation-delay: -4s;
}
.rung[_ngcontent-%COMP%] {
  stroke: rgba(46, 125, 107, 0.3);
  stroke-width: 1;
  animation: _ngcontent-%COMP%_dnaFloat 8s ease-in-out infinite alternate;
}
@keyframes _ngcontent-%COMP%_dnaFloat {
  0% {
    transform: translateY(0);
  }
  100% {
    transform: translateY(-15px);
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
  width: 900px;
  height: 600px;
  background:
    radial-gradient(
      ellipse at center,
      rgba(20, 54, 45, 0.2) 0%,
      rgba(46, 125, 107, 0.07) 40%,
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
    transform: translate(-50%, -50%) scale(1.08);
  }
}
.bg-medical[_ngcontent-%COMP%] {
  position: absolute;
  inset: 0;
}
.med-icon[_ngcontent-%COMP%] {
  position: absolute;
  color: rgba(46, 125, 107, 0.18);
  animation: _ngcontent-%COMP%_medFloat linear infinite;
  font-size: 22px;
}
.m1[_ngcontent-%COMP%] {
  top: 10%;
  right: 12%;
  font-size: 28px;
  animation-duration: 14s;
  animation-delay: 0s;
}
.m2[_ngcontent-%COMP%] {
  top: 30%;
  right: 6%;
  font-size: 16px;
  animation-duration: 18s;
  animation-delay: -5s;
}
.m3[_ngcontent-%COMP%] {
  top: 55%;
  right: 15%;
  font-size: 20px;
  animation-duration: 22s;
  animation-delay: -9s;
}
.m4[_ngcontent-%COMP%] {
  top: 75%;
  right: 8%;
  font-size: 14px;
  animation-duration: 16s;
  animation-delay: -3s;
}
.m5[_ngcontent-%COMP%] {
  top: 20%;
  left: 15%;
  font-size: 18px;
  animation-duration: 20s;
  animation-delay: -7s;
}
.m6[_ngcontent-%COMP%] {
  top: 65%;
  left: 10%;
  font-size: 22px;
  animation-duration: 26s;
  animation-delay: -12s;
}
.m7[_ngcontent-%COMP%] {
  top: 45%;
  left: 18%;
  font-size: 15px;
  animation-duration: 24s;
  animation-delay: -15s;
}
@keyframes _ngcontent-%COMP%_medFloat {
  0% {
    transform: translateY(0) rotate(0deg);
    opacity: 0.4;
  }
  25% {
    transform: translateY(-20px) rotate(10deg);
    opacity: 0.8;
  }
  50% {
    transform: translateY(-10px) rotate(-5deg);
    opacity: 0.5;
  }
  75% {
    transform: translateY(-28px) rotate(7deg);
    opacity: 0.75;
  }
  100% {
    transform: translateY(0) rotate(0deg);
    opacity: 0.4;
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
  fill: rgba(93, 212, 176, 0.9);
  filter: drop-shadow(0 0 6px rgba(93, 212, 176, 0.8));
  animation: _ngcontent-%COMP%_ecgDotMove 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
@keyframes _ngcontent-%COMP%_ecgDotMove {
  0% {
    cx: 0;
    opacity: 0;
  }
  5% {
    opacity: 1;
  }
  70% {
    cx: 1440;
    opacity: 1;
  }
  100% {
    cx: 1640;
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
      rgba(2, 12, 16, 0.6) 100%);
}
.fp-card[_ngcontent-%COMP%] {
  position: relative;
  z-index: 10;
  width: 100%;
  max-width: 420px;
  background: rgba(8, 18, 28, 0.92);
  backdrop-filter: blur(24px);
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 24px;
  padding: 40px 36px 32px;
  box-shadow:
    0 32px 64px rgba(0, 0, 0, 0.6),
    0 0 0 1px rgba(255, 255, 255, 0.04),
    inset 0 1px 0 rgba(255, 255, 255, 0.05);
  margin: 20px;
  animation: _ngcontent-%COMP%_cardIn 0.65s cubic-bezier(0.2, 0.9, 0.4, 1.1) both;
}
@keyframes _ngcontent-%COMP%_cardIn {
  from {
    opacity: 0;
    transform: translateY(28px) scale(0.96);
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
  border-radius: 15px;
  background: rgba(46, 125, 107, 0.12);
  border: 1px solid rgba(46, 125, 107, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  color: #5dd4b0;
  box-shadow: 0 0 20px rgba(46, 125, 107, 0.15);
  transition: color 0.3s;
}
.card-top[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {
  font-size: 20px;
  font-weight: 800;
  color: rgba(255, 255, 255, 0.92);
  letter-spacing: -0.3px;
  margin-bottom: 3px;
}
.card-top[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.3);
  line-height: 1.4;
}
.success-state[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 14px;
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
.success-inner[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 12px;
  background: rgba(46, 125, 107, 0.07);
  border: 1px solid rgba(46, 125, 107, 0.2);
  border-radius: 14px;
  padding: 24px 20px;
}
.success-icon[_ngcontent-%COMP%] {
  font-size: 44px;
  color: #5dd4b0;
  filter: drop-shadow(0 0 14px rgba(93, 212, 176, 0.4));
}
.success-inner[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.5);
  line-height: 1.6;
}
.success-inner[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {
  color: rgba(110, 231, 192, 0.8);
}
.dev-token[_ngcontent-%COMP%] {
  background: rgba(253, 224, 71, 0.05);
  border: 1px solid rgba(253, 224, 71, 0.22);
  border-radius: 12px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.dev-badge[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 10px;
  font-weight: 800;
  background: rgba(253, 224, 71, 0.12);
  color: #fde047;
  border: 1px solid rgba(253, 224, 71, 0.25);
  padding: 3px 10px;
  border-radius: 20px;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  width: fit-content;
}
.dev-token[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  font-size: 11.5px;
  color: rgba(253, 224, 71, 0.55);
  line-height: 1.5;
}
.dev-token[_ngcontent-%COMP%]   code[_ngcontent-%COMP%] {
  display: block;
  font-size: 10.5px;
  word-break: break-all;
  background: rgba(0, 0, 0, 0.35);
  border: 1px solid rgba(253, 224, 71, 0.15);
  padding: 8px 12px;
  border-radius: 8px;
  color: rgba(253, 224, 71, 0.75);
  font-family: "Courier New", monospace;
}
.btn-reset-now[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  height: 40px;
  border-radius: 10px;
  background:
    linear-gradient(
      105deg,
      #14362D 0%,
      #2E7D6B 100%);
  color: white;
  font-size: 13px;
  font-weight: 700;
  text-decoration: none;
  transition: opacity 0.2s, transform 0.2s;
}
.btn-reset-now[_ngcontent-%COMP%]:hover {
  opacity: 0.88;
  transform: translateY(-1px);
}
.btn-back[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  color: rgba(255, 255, 255, 0.3);
  font-size: 12.5px;
  font-weight: 500;
  text-decoration: none;
  transition: color 0.2s;
}
.btn-back[_ngcontent-%COMP%]:hover {
  color: rgba(110, 231, 192, 0.7);
}
.form-group[_ngcontent-%COMP%] {
  margin-bottom: 20px;
}
.form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 11.5px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.5);
  margin-bottom: 8px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  font-size: 11px;
  color: rgba(46, 125, 107, 0.7);
}
.input-wrap[_ngcontent-%COMP%] {
  position: relative;
}
.form-control[_ngcontent-%COMP%] {
  width: 100%;
  height: 50px;
  padding: 0 46px 0 16px;
  font-size: 13.5px;
  border: 1.5px solid rgba(255, 255, 255, 0.07);
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.04);
  color: rgba(255, 255, 255, 0.88);
  outline: none;
  transition:
    border-color 0.2s,
    background 0.2s,
    box-shadow 0.2s;
}
.form-control[_ngcontent-%COMP%]:hover {
  border-color: rgba(46, 125, 107, 0.3);
  background: rgba(255, 255, 255, 0.05);
}
.form-control[_ngcontent-%COMP%]:focus {
  border-color: rgba(46, 125, 107, 0.7);
  background: rgba(46, 125, 107, 0.06);
  box-shadow: 0 0 0 3px rgba(46, 125, 107, 0.12), 0 0 12px rgba(46, 125, 107, 0.08);
}
.form-control[_ngcontent-%COMP%]::placeholder {
  color: rgba(255, 255, 255, 0.18);
}
.form-control[_ngcontent-%COMP%]:-webkit-autofill {
  -webkit-box-shadow: 0 0 0 100px #08121c inset;
  -webkit-text-fill-color: rgba(255, 255, 255, 0.88);
}
.input-icon[_ngcontent-%COMP%] {
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: rgba(255, 255, 255, 0.18);
  font-size: 18px;
  pointer-events: none;
}
.field-error[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  color: #f87171;
  margin-top: 7px;
  background: rgba(248, 113, 113, 0.08);
  border: 1px solid rgba(248, 113, 113, 0.2);
  padding: 5px 10px;
  border-radius: 8px;
}
.field-error[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  font-size: 11px;
  flex-shrink: 0;
}
.alert-error[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 9px;
  margin-bottom: 14px;
  background: rgba(220, 38, 38, 0.08);
  border: 1px solid rgba(220, 38, 38, 0.22);
  border-radius: 10px;
  padding: 11px 14px;
  font-size: 12.5px;
  color: #f87171;
  animation: _ngcontent-%COMP%_shakeIn 0.35s ease;
}
.alert-error[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  font-size: 15px;
  flex-shrink: 0;
}
@keyframes _ngcontent-%COMP%_shakeIn {
  0%, 100% {
    transform: translateX(0);
  }
  20% {
    transform: translateX(-6px);
  }
  40% {
    transform: translateX(6px);
  }
  60% {
    transform: translateX(-4px);
  }
  80% {
    transform: translateX(4px);
  }
}
.btn-signin[_ngcontent-%COMP%] {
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
  gap: 9px;
  transition:
    background-position 0.4s ease,
    transform 0.2s,
    box-shadow 0.25s;
  box-shadow: 0 4px 20px rgba(20, 54, 45, 0.55), 0 0 0 1px rgba(46, 125, 107, 0.3);
  letter-spacing: 0.2px;
}
.btn-signin[_ngcontent-%COMP%]:hover:not(:disabled) {
  background-position: 0 0;
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(20, 54, 45, 0.7), 0 0 0 1px rgba(46, 125, 107, 0.5);
}
.btn-signin[_ngcontent-%COMP%]:active:not(:disabled) {
  transform: translateY(0);
}
.btn-signin[_ngcontent-%COMP%]:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.btn-spinner[_ngcontent-%COMP%] {
  width: 17px;
  height: 17px;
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
.form-register[_ngcontent-%COMP%] {
  text-align: center;
  margin-top: 20px;
  font-size: 12.5px;
  color: rgba(255, 255, 255, 0.28);
}
.form-register[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {
  color: rgba(93, 212, 176, 0.8);
  font-weight: 600;
  text-decoration: none;
  margin-left: 4px;
  transition: color 0.2s;
}
.form-register[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {
  color: #6ee7c0;
}
.card-footer-note[_ngcontent-%COMP%] {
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
.card-footer-note[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  font-size: 12px;
  color: rgba(46, 125, 107, 0.5);
}
@media (max-width: 480px) {
  .fp-card[_ngcontent-%COMP%] {
    padding: 32px 24px 28px;
    margin: 12px;
    border-radius: 20px;
  }
  .card-top[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {
    font-size: 18px;
  }
  .bg-dna[_ngcontent-%COMP%] {
    display: none;
  }
}
@media (max-height: 600px) {
  .fp-card[_ngcontent-%COMP%] {
    padding: 24px 28px;
  }
  .bg-ecg[_ngcontent-%COMP%] {
    display: none;
  }
}
/*# sourceMappingURL=forgot-password.component.css.map */`] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ForgotPasswordComponent, [{
    type: Component,
    args: [{ selector: "app-forgot-password", standalone: true, imports: [CommonModule, FormsModule, RouterModule], template: `<div class="fp-page">

  <!-- Background (matches member login) -->
  <div class="fp-bg">
    <div class="bg-orb orb-1"></div>
    <div class="bg-orb orb-2"></div>
    <div class="bg-orb orb-3"></div>
    <div class="bg-orb orb-4"></div>

    <svg class="bg-dna" viewBox="0 0 200 800" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <g class="dna-strand">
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
      <span class="med-icon m1"><i class="bi bi-heart-pulse-fill"></i></span>
      <span class="med-icon m2"><i class="bi bi-capsule"></i></span>
      <span class="med-icon m3"><i class="bi bi-activity"></i></span>
      <span class="med-icon m4"><i class="bi bi-heart-fill"></i></span>
      <span class="med-icon m5"><i class="bi bi-bandaid-fill"></i></span>
      <span class="med-icon m6"><i class="bi bi-thermometer-half"></i></span>
      <span class="med-icon m7"><i class="bi bi-plus-circle-fill"></i></span>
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

  <!-- Card -->
  <div class="fp-card">

    <div class="card-top">
      <div class="card-logo">
        <i class="bi" [class.bi-envelope-check-fill]="sent" [class.bi-shield-lock-fill]="!sent"></i>
      </div>
      <div>
        <h2>{{ sent ? 'Email Sent!' : 'Forgot Password?' }}</h2>
        <p>{{ sent ? 'Check your inbox for the reset link' : 'Enter your email to receive a reset link' }}</p>
      </div>
    </div>

    <!-- Success state -->
    <div class="success-state" *ngIf="sent">
      <div class="success-inner">
        <i class="bi bi-envelope-check-fill success-icon"></i>
        <p>If <strong>{{ email }}</strong> is registered, a password reset link has been sent to your inbox.</p>
      </div>

      <!-- Dev token (no-SMTP mode) -->
      <div class="dev-token" *ngIf="devToken">
        <div class="dev-badge"><i class="bi bi-code-slash"></i> DEV MODE</div>
        <p>No email server configured. Use this token to reset:</p>
        <code>{{ devToken }}</code>
        <a [routerLink]="['/auth/reset-password']" [queryParams]="{ token: devToken }" class="btn-reset-now">
          <i class="bi bi-key-fill"></i> Reset Password Now
        </a>
      </div>

      <a routerLink="/auth/login" class="btn-back">
        <i class="bi bi-arrow-left"></i> Back to Sign In
      </a>
    </div>

    <!-- Form state -->
    <form (ngSubmit)="onSubmit()" *ngIf="!sent" #fpForm="ngForm">

      <div class="form-group">
        <label for="email"><i class="bi bi-envelope-fill"></i> Email Address</label>
        <div class="input-wrap">
          <input
            id="email"
            type="email"
            class="form-control"
            [(ngModel)]="email"
            name="email"
            #emailField="ngModel"
            required
            email
            autofocus
            placeholder="doctor&#64;example.com"
          />
          <i class="bi bi-person-circle input-icon"></i>
        </div>
        <div class="field-error" *ngIf="emailField.invalid && emailField.touched">
          <i class="bi bi-exclamation-circle-fill"></i>
          <span *ngIf="emailField.errors?.['required']">Email is required</span>
          <span *ngIf="emailField.errors?.['email']">Enter a valid email address</span>
        </div>
      </div>

      <div class="alert-error" *ngIf="errorMessage">
        <i class="bi bi-exclamation-triangle-fill"></i>
        <span>{{ errorMessage }}</span>
      </div>

      <button type="submit" class="btn-signin" [disabled]="fpForm.invalid || isLoading">
        <span class="btn-spinner" *ngIf="isLoading"></span>
        <i class="bi bi-send-fill" *ngIf="!isLoading"></i>
        {{ isLoading ? 'Sending\u2026' : 'Send Reset Link' }}
      </button>

    </form>

    <div class="form-register" *ngIf="!sent">
      Remembered your password? <a routerLink="/auth/login">Sign in</a>
    </div>

    <div class="card-footer-note">
      <i class="bi bi-shield-lock-fill"></i>
      &copy; {{ currentYear }} Pampanga Medical Society
    </div>
  </div>
</div>
`, styles: [`@charset "UTF-8";

/* src/app/core/auth/forgot-password/forgot-password.component.scss */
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
.fp-page {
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
.fp-bg {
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
  animation: dnaFloat 8s ease-in-out infinite alternate;
}
.strand-a {
  stroke: rgba(46, 125, 107, 0.55);
}
.strand-b {
  stroke: rgba(20, 54, 45, 0.7);
  animation-delay: -4s;
}
.rung {
  stroke: rgba(46, 125, 107, 0.3);
  stroke-width: 1;
  animation: dnaFloat 8s ease-in-out infinite alternate;
}
@keyframes dnaFloat {
  0% {
    transform: translateY(0);
  }
  100% {
    transform: translateY(-15px);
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
  width: 900px;
  height: 600px;
  background:
    radial-gradient(
      ellipse at center,
      rgba(20, 54, 45, 0.2) 0%,
      rgba(46, 125, 107, 0.07) 40%,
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
    transform: translate(-50%, -50%) scale(1.08);
  }
}
.bg-medical {
  position: absolute;
  inset: 0;
}
.med-icon {
  position: absolute;
  color: rgba(46, 125, 107, 0.18);
  animation: medFloat linear infinite;
  font-size: 22px;
}
.m1 {
  top: 10%;
  right: 12%;
  font-size: 28px;
  animation-duration: 14s;
  animation-delay: 0s;
}
.m2 {
  top: 30%;
  right: 6%;
  font-size: 16px;
  animation-duration: 18s;
  animation-delay: -5s;
}
.m3 {
  top: 55%;
  right: 15%;
  font-size: 20px;
  animation-duration: 22s;
  animation-delay: -9s;
}
.m4 {
  top: 75%;
  right: 8%;
  font-size: 14px;
  animation-duration: 16s;
  animation-delay: -3s;
}
.m5 {
  top: 20%;
  left: 15%;
  font-size: 18px;
  animation-duration: 20s;
  animation-delay: -7s;
}
.m6 {
  top: 65%;
  left: 10%;
  font-size: 22px;
  animation-duration: 26s;
  animation-delay: -12s;
}
.m7 {
  top: 45%;
  left: 18%;
  font-size: 15px;
  animation-duration: 24s;
  animation-delay: -15s;
}
@keyframes medFloat {
  0% {
    transform: translateY(0) rotate(0deg);
    opacity: 0.4;
  }
  25% {
    transform: translateY(-20px) rotate(10deg);
    opacity: 0.8;
  }
  50% {
    transform: translateY(-10px) rotate(-5deg);
    opacity: 0.5;
  }
  75% {
    transform: translateY(-28px) rotate(7deg);
    opacity: 0.75;
  }
  100% {
    transform: translateY(0) rotate(0deg);
    opacity: 0.4;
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
  fill: rgba(93, 212, 176, 0.9);
  filter: drop-shadow(0 0 6px rgba(93, 212, 176, 0.8));
  animation: ecgDotMove 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
@keyframes ecgDotMove {
  0% {
    cx: 0;
    opacity: 0;
  }
  5% {
    opacity: 1;
  }
  70% {
    cx: 1440;
    opacity: 1;
  }
  100% {
    cx: 1640;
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
      rgba(2, 12, 16, 0.6) 100%);
}
.fp-card {
  position: relative;
  z-index: 10;
  width: 100%;
  max-width: 420px;
  background: rgba(8, 18, 28, 0.92);
  backdrop-filter: blur(24px);
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 24px;
  padding: 40px 36px 32px;
  box-shadow:
    0 32px 64px rgba(0, 0, 0, 0.6),
    0 0 0 1px rgba(255, 255, 255, 0.04),
    inset 0 1px 0 rgba(255, 255, 255, 0.05);
  margin: 20px;
  animation: cardIn 0.65s cubic-bezier(0.2, 0.9, 0.4, 1.1) both;
}
@keyframes cardIn {
  from {
    opacity: 0;
    transform: translateY(28px) scale(0.96);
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
  border-radius: 15px;
  background: rgba(46, 125, 107, 0.12);
  border: 1px solid rgba(46, 125, 107, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  color: #5dd4b0;
  box-shadow: 0 0 20px rgba(46, 125, 107, 0.15);
  transition: color 0.3s;
}
.card-top h2 {
  font-size: 20px;
  font-weight: 800;
  color: rgba(255, 255, 255, 0.92);
  letter-spacing: -0.3px;
  margin-bottom: 3px;
}
.card-top p {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.3);
  line-height: 1.4;
}
.success-state {
  display: flex;
  flex-direction: column;
  gap: 14px;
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
.success-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 12px;
  background: rgba(46, 125, 107, 0.07);
  border: 1px solid rgba(46, 125, 107, 0.2);
  border-radius: 14px;
  padding: 24px 20px;
}
.success-icon {
  font-size: 44px;
  color: #5dd4b0;
  filter: drop-shadow(0 0 14px rgba(93, 212, 176, 0.4));
}
.success-inner p {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.5);
  line-height: 1.6;
}
.success-inner strong {
  color: rgba(110, 231, 192, 0.8);
}
.dev-token {
  background: rgba(253, 224, 71, 0.05);
  border: 1px solid rgba(253, 224, 71, 0.22);
  border-radius: 12px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.dev-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 10px;
  font-weight: 800;
  background: rgba(253, 224, 71, 0.12);
  color: #fde047;
  border: 1px solid rgba(253, 224, 71, 0.25);
  padding: 3px 10px;
  border-radius: 20px;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  width: fit-content;
}
.dev-token p {
  font-size: 11.5px;
  color: rgba(253, 224, 71, 0.55);
  line-height: 1.5;
}
.dev-token code {
  display: block;
  font-size: 10.5px;
  word-break: break-all;
  background: rgba(0, 0, 0, 0.35);
  border: 1px solid rgba(253, 224, 71, 0.15);
  padding: 8px 12px;
  border-radius: 8px;
  color: rgba(253, 224, 71, 0.75);
  font-family: "Courier New", monospace;
}
.btn-reset-now {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  height: 40px;
  border-radius: 10px;
  background:
    linear-gradient(
      105deg,
      #14362D 0%,
      #2E7D6B 100%);
  color: white;
  font-size: 13px;
  font-weight: 700;
  text-decoration: none;
  transition: opacity 0.2s, transform 0.2s;
}
.btn-reset-now:hover {
  opacity: 0.88;
  transform: translateY(-1px);
}
.btn-back {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  color: rgba(255, 255, 255, 0.3);
  font-size: 12.5px;
  font-weight: 500;
  text-decoration: none;
  transition: color 0.2s;
}
.btn-back:hover {
  color: rgba(110, 231, 192, 0.7);
}
.form-group {
  margin-bottom: 20px;
}
.form-group label {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 11.5px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.5);
  margin-bottom: 8px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.form-group label i {
  font-size: 11px;
  color: rgba(46, 125, 107, 0.7);
}
.input-wrap {
  position: relative;
}
.form-control {
  width: 100%;
  height: 50px;
  padding: 0 46px 0 16px;
  font-size: 13.5px;
  border: 1.5px solid rgba(255, 255, 255, 0.07);
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.04);
  color: rgba(255, 255, 255, 0.88);
  outline: none;
  transition:
    border-color 0.2s,
    background 0.2s,
    box-shadow 0.2s;
}
.form-control:hover {
  border-color: rgba(46, 125, 107, 0.3);
  background: rgba(255, 255, 255, 0.05);
}
.form-control:focus {
  border-color: rgba(46, 125, 107, 0.7);
  background: rgba(46, 125, 107, 0.06);
  box-shadow: 0 0 0 3px rgba(46, 125, 107, 0.12), 0 0 12px rgba(46, 125, 107, 0.08);
}
.form-control::placeholder {
  color: rgba(255, 255, 255, 0.18);
}
.form-control:-webkit-autofill {
  -webkit-box-shadow: 0 0 0 100px #08121c inset;
  -webkit-text-fill-color: rgba(255, 255, 255, 0.88);
}
.input-icon {
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: rgba(255, 255, 255, 0.18);
  font-size: 18px;
  pointer-events: none;
}
.field-error {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  color: #f87171;
  margin-top: 7px;
  background: rgba(248, 113, 113, 0.08);
  border: 1px solid rgba(248, 113, 113, 0.2);
  padding: 5px 10px;
  border-radius: 8px;
}
.field-error i {
  font-size: 11px;
  flex-shrink: 0;
}
.alert-error {
  display: flex;
  align-items: center;
  gap: 9px;
  margin-bottom: 14px;
  background: rgba(220, 38, 38, 0.08);
  border: 1px solid rgba(220, 38, 38, 0.22);
  border-radius: 10px;
  padding: 11px 14px;
  font-size: 12.5px;
  color: #f87171;
  animation: shakeIn 0.35s ease;
}
.alert-error i {
  font-size: 15px;
  flex-shrink: 0;
}
@keyframes shakeIn {
  0%, 100% {
    transform: translateX(0);
  }
  20% {
    transform: translateX(-6px);
  }
  40% {
    transform: translateX(6px);
  }
  60% {
    transform: translateX(-4px);
  }
  80% {
    transform: translateX(4px);
  }
}
.btn-signin {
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
  gap: 9px;
  transition:
    background-position 0.4s ease,
    transform 0.2s,
    box-shadow 0.25s;
  box-shadow: 0 4px 20px rgba(20, 54, 45, 0.55), 0 0 0 1px rgba(46, 125, 107, 0.3);
  letter-spacing: 0.2px;
}
.btn-signin:hover:not(:disabled) {
  background-position: 0 0;
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(20, 54, 45, 0.7), 0 0 0 1px rgba(46, 125, 107, 0.5);
}
.btn-signin:active:not(:disabled) {
  transform: translateY(0);
}
.btn-signin:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.btn-spinner {
  width: 17px;
  height: 17px;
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
.form-register {
  text-align: center;
  margin-top: 20px;
  font-size: 12.5px;
  color: rgba(255, 255, 255, 0.28);
}
.form-register a {
  color: rgba(93, 212, 176, 0.8);
  font-weight: 600;
  text-decoration: none;
  margin-left: 4px;
  transition: color 0.2s;
}
.form-register a:hover {
  color: #6ee7c0;
}
.card-footer-note {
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
.card-footer-note i {
  font-size: 12px;
  color: rgba(46, 125, 107, 0.5);
}
@media (max-width: 480px) {
  .fp-card {
    padding: 32px 24px 28px;
    margin: 12px;
    border-radius: 20px;
  }
  .card-top h2 {
    font-size: 18px;
  }
  .bg-dna {
    display: none;
  }
}
@media (max-height: 600px) {
  .fp-card {
    padding: 24px 28px;
  }
  .bg-ecg {
    display: none;
  }
}
/*# sourceMappingURL=forgot-password.component.css.map */
`] }]
  }], () => [{ type: HttpClient }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ForgotPasswordComponent, { className: "ForgotPasswordComponent", filePath: "app/core/auth/forgot-password/forgot-password.component.ts", lineNumber: 15 });
})();
export {
  ForgotPasswordComponent
};
//# sourceMappingURL=chunk-OYWKJERJ.js.map
