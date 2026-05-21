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

// src/app/pages/admin/auth/forgot-password/forgot-password.ts
var _c0 = () => ["/admin/reset-password"];
var _c1 = (a0) => ({ token: a0 });
function ForgotPasswordComponent_div_59_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 49)(1, "div", 50);
    \u0275\u0275element(2, "i", 51);
    \u0275\u0275text(3, " DEV MODE");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p");
    \u0275\u0275text(5, "No email server configured. Use this token to reset:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "code");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "a", 52);
    \u0275\u0275element(9, "i", 34);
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
function ForgotPasswordComponent_div_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 43)(1, "div", 44);
    \u0275\u0275element(2, "i", 45);
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "If ");
    \u0275\u0275elementStart(5, "strong");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275text(7, " is registered as an admin, a password reset link has been sent.");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(8, ForgotPasswordComponent_div_59_div_8_Template, 11, 6, "div", 46);
    \u0275\u0275elementStart(9, "a", 47);
    \u0275\u0275element(10, "i", 48);
    \u0275\u0275text(11, " Back to Admin Login ");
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
function ForgotPasswordComponent_form_60_div_10_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Email is required");
    \u0275\u0275elementEnd();
  }
}
function ForgotPasswordComponent_form_60_div_10_span_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Enter a valid email address");
    \u0275\u0275elementEnd();
  }
}
function ForgotPasswordComponent_form_60_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 65);
    \u0275\u0275element(1, "i", 66);
    \u0275\u0275template(2, ForgotPasswordComponent_form_60_div_10_span_2_Template, 2, 0, "span", 67)(3, ForgotPasswordComponent_form_60_div_10_span_3_Template, 2, 0, "span", 67);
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
function ForgotPasswordComponent_form_60_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 68);
    \u0275\u0275element(1, "i", 69);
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
function ForgotPasswordComponent_form_60_span_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 70);
  }
}
function ForgotPasswordComponent_form_60_i_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 71);
  }
}
function ForgotPasswordComponent_form_60_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 53, 0);
    \u0275\u0275listener("ngSubmit", function ForgotPasswordComponent_form_60_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onSubmit());
    });
    \u0275\u0275elementStart(2, "div", 54)(3, "label", 55);
    \u0275\u0275element(4, "i", 56);
    \u0275\u0275text(5, " Admin Email Address ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 57)(7, "input", 58, 1);
    \u0275\u0275twoWayListener("ngModelChange", function ForgotPasswordComponent_form_60_Template_input_ngModelChange_7_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.email, $event) || (ctx_r0.email = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275element(9, "i", 59);
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, ForgotPasswordComponent_form_60_div_10_Template, 4, 2, "div", 60);
    \u0275\u0275elementEnd();
    \u0275\u0275template(11, ForgotPasswordComponent_form_60_div_11_Template, 4, 1, "div", 61);
    \u0275\u0275elementStart(12, "button", 62);
    \u0275\u0275template(13, ForgotPasswordComponent_form_60_span_13_Template, 1, 0, "span", 63)(14, ForgotPasswordComponent_form_60_i_14_Template, 1, 0, "i", 64);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "a", 47);
    \u0275\u0275element(17, "i", 48);
    \u0275\u0275text(18, " Back to Admin Login ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const forgotForm_r4 = \u0275\u0275reference(1);
    const emailField_r3 = \u0275\u0275reference(8);
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.email);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", emailField_r3.invalid && emailField_r3.touched);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.errorMessage);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", forgotForm_r4.invalid || ctx_r0.isLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.isLoading);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.isLoading);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.isLoading ? "Sending\u2026" : "Send Reset Link", " ");
  }
}
var ForgotPasswordComponent = class _ForgotPasswordComponent {
  http;
  email = "";
  isLoading = false;
  sent = false;
  devToken = "";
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
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ForgotPasswordComponent, selectors: [["app-forgot-password"]], decls: 64, vars: 17, consts: [["forgotForm", "ngForm"], ["emailField", "ngModel"], [1, "login-page"], [1, "login-bg"], [1, "bg-orb", "orb-1"], [1, "bg-orb", "orb-2"], [1, "bg-orb", "orb-3"], [1, "bg-orb", "orb-4"], [1, "bg-hex"], [1, "bg-spotlight"], [1, "bg-crosses"], [1, "cross", "c1"], [1, "bi", "bi-plus-lg"], [1, "cross", "c2"], [1, "cross", "c3"], [1, "cross", "c4"], [1, "cross", "c5"], [1, "cross", "c6"], [1, "bi", "bi-heart-pulse"], [1, "cross", "c7"], [1, "bi", "bi-shield-heart"], [1, "login-panel"], [1, "brand-panel"], [1, "brand-logo"], [1, "bi", "bi-shield-heart-fill"], [1, "brand-title"], [1, "brand-sub"], [1, "brand-divider"], [1, "brand-desc"], [1, "brand-steps"], [1, "step"], [1, "step-dot"], [1, "bi"], [1, "bi", "bi-inbox-fill"], [1, "bi", "bi-key-fill"], [1, "form-panel"], [1, "form-panel-inner"], [1, "fp-header"], [1, "fp-icon"], ["class", "success-box", 4, "ngIf"], [3, "ngSubmit", 4, "ngIf"], [1, "form-footer"], [1, "bi", "bi-shield-lock-fill"], [1, "success-box"], [1, "success-inner"], [1, "bi", "bi-envelope-check-fill", "success-icon"], ["class", "dev-token-box", 4, "ngIf"], ["routerLink", "/admin/login", 1, "btn-back"], [1, "bi", "bi-arrow-left"], [1, "dev-token-box"], [1, "dev-badge"], [1, "bi", "bi-code-slash"], [1, "btn-signin", 3, "routerLink", "queryParams"], [3, "ngSubmit"], [1, "field-group"], [1, "field-label"], [1, "bi", "bi-envelope-fill"], [1, "field-wrap"], ["type", "email", "name", "email", "required", "", "email", "", "placeholder", "admin@pampangamedical.org", "autocomplete", "email", 1, "field-input", 3, "ngModelChange", "ngModel"], [1, "bi", "bi-person-badge", "field-icon"], ["class", "field-error", 4, "ngIf"], ["class", "alert-error", 4, "ngIf"], ["type", "submit", 1, "btn-signin", 3, "disabled"], ["class", "btn-spinner", 4, "ngIf"], ["class", "bi bi-send-fill", 4, "ngIf"], [1, "field-error"], [1, "bi", "bi-exclamation-circle-fill"], [4, "ngIf"], [1, "alert-error"], [1, "bi", "bi-shield-exclamation"], [1, "btn-spinner"], [1, "bi", "bi-send-fill"]], template: function ForgotPasswordComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 2)(1, "div", 3);
      \u0275\u0275element(2, "div", 4)(3, "div", 5)(4, "div", 6)(5, "div", 7)(6, "div", 8)(7, "div", 9);
      \u0275\u0275elementStart(8, "div", 10)(9, "span", 11);
      \u0275\u0275element(10, "i", 12);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "span", 13);
      \u0275\u0275element(12, "i", 12);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "span", 14);
      \u0275\u0275element(14, "i", 12);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "span", 15);
      \u0275\u0275element(16, "i", 12);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "span", 16);
      \u0275\u0275element(18, "i", 12);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "span", 17);
      \u0275\u0275element(20, "i", 18);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "span", 19);
      \u0275\u0275element(22, "i", 20);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(23, "div", 21)(24, "div", 22)(25, "div", 23);
      \u0275\u0275element(26, "i", 24);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "h1", 25);
      \u0275\u0275text(28, "PMS Admin Portal");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(29, "p", 26);
      \u0275\u0275text(30, "Pampanga Medical Society");
      \u0275\u0275elementEnd();
      \u0275\u0275element(31, "div", 27);
      \u0275\u0275elementStart(32, "p", 28);
      \u0275\u0275text(33, "Secure password recovery for authorized administrators only.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(34, "div", 29)(35, "div", 30)(36, "div", 31);
      \u0275\u0275element(37, "i", 32);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(38, "span");
      \u0275\u0275text(39, "Enter your admin email");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(40, "div", 30)(41, "div", 31);
      \u0275\u0275element(42, "i", 33);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(43, "span");
      \u0275\u0275text(44, "Check your inbox for the reset link");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(45, "div", 30)(46, "div", 31);
      \u0275\u0275element(47, "i", 34);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(48, "span");
      \u0275\u0275text(49, "Set a new password");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(50, "div", 35)(51, "div", 36)(52, "div", 37)(53, "div", 38);
      \u0275\u0275element(54, "i", 32);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(55, "h2");
      \u0275\u0275text(56);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(57, "p");
      \u0275\u0275text(58);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(59, ForgotPasswordComponent_div_59_Template, 12, 2, "div", 39)(60, ForgotPasswordComponent_form_60_Template, 19, 7, "form", 40);
      \u0275\u0275elementStart(61, "div", 41);
      \u0275\u0275element(62, "i", 42);
      \u0275\u0275text(63);
      \u0275\u0275elementEnd()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(35);
      \u0275\u0275classProp("step-done", ctx.sent);
      \u0275\u0275advance(2);
      \u0275\u0275classProp("bi-check-lg", ctx.sent)("bi-envelope-fill", !ctx.sent);
      \u0275\u0275advance(3);
      \u0275\u0275classProp("step-done", ctx.sent);
      \u0275\u0275advance(14);
      \u0275\u0275classProp("bi-envelope-check-fill", ctx.sent)("bi-lock-fill", !ctx.sent);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.sent ? "Email Sent!" : "Forgot Password?");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.sent ? "Check your inbox for the reset link" : "Enter your admin email and we'll send a reset link");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.sent);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.sent);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" \xA9 ", ctx.currentYear, " Pampanga Medical Society ");
    }
  }, dependencies: [CommonModule, NgIf, FormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, EmailValidator, NgModel, NgForm, RouterModule, RouterLink], styles: [`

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
.login-page[_ngcontent-%COMP%] {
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
.login-bg[_ngcontent-%COMP%] {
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
  width: 700px;
  height: 700px;
  background:
    radial-gradient(
      circle at 40% 40%,
      rgba(20, 54, 45, .75) 0%,
      rgba(14, 42, 35, .4) 50%,
      transparent 70%);
  top: -220px;
  left: -180px;
  animation-duration: 16s;
}
.orb-2[_ngcontent-%COMP%] {
  width: 550px;
  height: 550px;
  background:
    radial-gradient(
      circle at 60% 60%,
      rgba(46, 125, 107, .5) 0%,
      rgba(20, 54, 45, .25) 55%,
      transparent 70%);
  bottom: -160px;
  right: -120px;
  animation-duration: 12s;
  animation-delay: -6s;
}
.orb-3[_ngcontent-%COMP%] {
  width: 380px;
  height: 380px;
  background:
    radial-gradient(
      circle,
      rgba(10, 80, 60, .4) 0%,
      transparent 65%);
  top: 30%;
  left: 55%;
  animation-duration: 20s;
  animation-delay: -10s;
}
.orb-4[_ngcontent-%COMP%] {
  width: 280px;
  height: 280px;
  background:
    radial-gradient(
      circle,
      rgba(30, 100, 80, .3) 0%,
      transparent 70%);
  top: 10%;
  right: 30%;
  animation-duration: 14s;
  animation-delay: -3s;
}
@keyframes _ngcontent-%COMP%_orbDrift {
  0% {
    transform: translate(0, 0) scale(1);
  }
  33% {
    transform: translate(18px, -14px) scale(1.04);
  }
  66% {
    transform: translate(-12px, 20px) scale(.97);
  }
  100% {
    transform: translate(22px, 8px) scale(1.06);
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
  width: 1100px;
  height: 700px;
  background:
    radial-gradient(
      ellipse at center,
      rgba(20, 54, 45, .22) 0%,
      rgba(46, 125, 107, .08) 40%,
      transparent 70%);
  border-radius: 50%;
  animation: _ngcontent-%COMP%_spotPulse 6s ease-in-out infinite alternate;
}
@keyframes _ngcontent-%COMP%_spotPulse {
  from {
    opacity: .7;
    transform: translate(-50%, -50%) scale(1);
  }
  to {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1.08);
  }
}
.bg-crosses[_ngcontent-%COMP%] {
  position: absolute;
  inset: 0;
}
.cross[_ngcontent-%COMP%] {
  position: absolute;
  color: rgba(46, 125, 107, 0.18);
  animation: _ngcontent-%COMP%_floatCross linear infinite;
  font-size: 20px;
  line-height: 1;
}
.c1[_ngcontent-%COMP%] {
  top: 8%;
  left: 6%;
  font-size: 14px;
  animation-duration: 20s;
  animation-delay: 0s;
}
.c2[_ngcontent-%COMP%] {
  top: 18%;
  right: 8%;
  font-size: 22px;
  animation-duration: 26s;
  animation-delay: -8s;
}
.c3[_ngcontent-%COMP%] {
  top: 60%;
  left: 4%;
  font-size: 11px;
  animation-duration: 18s;
  animation-delay: -4s;
}
.c4[_ngcontent-%COMP%] {
  bottom: 12%;
  left: 14%;
  font-size: 18px;
  animation-duration: 24s;
  animation-delay: -12s;
}
.c5[_ngcontent-%COMP%] {
  bottom: 20%;
  right: 6%;
  font-size: 13px;
  animation-duration: 22s;
  animation-delay: -6s;
}
.c6[_ngcontent-%COMP%] {
  top: 40%;
  left: 2%;
  font-size: 20px;
  animation-duration: 30s;
  animation-delay: -15s;
  color: rgba(46, 125, 107, .12);
}
.c7[_ngcontent-%COMP%] {
  top: 75%;
  right: 3%;
  font-size: 18px;
  animation-duration: 28s;
  animation-delay: -20s;
  color: rgba(46, 125, 107, .10);
}
@keyframes _ngcontent-%COMP%_floatCross {
  0% {
    transform: translateY(0) rotate(0deg);
    opacity: .5;
  }
  25% {
    transform: translateY(-18px) rotate(8deg);
    opacity: .9;
  }
  50% {
    transform: translateY(-8px) rotate(-4deg);
    opacity: .6;
  }
  75% {
    transform: translateY(-24px) rotate(6deg);
    opacity: .85;
  }
  100% {
    transform: translateY(0) rotate(0deg);
    opacity: .5;
  }
}
.login-bg[_ngcontent-%COMP%]::after {
  content: "";
  position: absolute;
  inset: 0;
  background:
    radial-gradient(
      ellipse at 50% 50%,
      transparent 35%,
      rgba(2, 12, 16, .55) 100%);
  pointer-events: none;
}
.login-panel[_ngcontent-%COMP%] {
  position: relative;
  z-index: 10;
  display: grid;
  grid-template-columns: 1fr 1fr;
  width: 100%;
  max-width: 980px;
  min-height: 580px;
  border-radius: 28px;
  overflow: hidden;
  box-shadow:
    0 40px 80px rgba(0, 0, 0, .65),
    0 0 0 1px rgba(255, 255, 255, .07),
    inset 0 1px 0 rgba(255, 255, 255, .05);
  margin: 24px;
  animation: _ngcontent-%COMP%_panelIn .7s cubic-bezier(.2, .9, .4, 1.1) both;
}
@keyframes _ngcontent-%COMP%_panelIn {
  from {
    opacity: 0;
    transform: translateY(32px) scale(.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
.brand-panel[_ngcontent-%COMP%] {
  background:
    linear-gradient(
      160deg,
      #0a1f18 0%,
      #0f2d22 30%,
      #133528 60%,
      #0d2820 100%);
  padding: 48px 40px;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
  border-right: 1px solid rgba(46, 125, 107, .2);
}
.brand-panel[_ngcontent-%COMP%]::before {
  content: "";
  position: absolute;
  top: -80px;
  right: -80px;
  width: 300px;
  height: 300px;
  background:
    radial-gradient(
      circle,
      rgba(46, 125, 107, .18) 0%,
      transparent 65%);
  pointer-events: none;
}
.brand-panel[_ngcontent-%COMP%]::after {
  content: "";
  position: absolute;
  bottom: -60px;
  left: -60px;
  width: 240px;
  height: 240px;
  background:
    radial-gradient(
      circle,
      rgba(20, 54, 45, .35) 0%,
      transparent 65%);
  pointer-events: none;
}
.brand-logo[_ngcontent-%COMP%] {
  width: 72px;
  height: 72px;
  border-radius: 20px;
  background:
    linear-gradient(
      135deg,
      rgba(46, 125, 107, .25),
      rgba(20, 54, 45, .4));
  border: 1px solid rgba(46, 125, 107, .35);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32px;
  color: #6ee7c0;
  margin-bottom: 20px;
  box-shadow:
    0 8px 24px rgba(0, 0, 0, .4),
    0 0 0 1px rgba(46, 125, 107, .2),
    inset 0 1px 0 rgba(255, 255, 255, .06);
}
.brand-title[_ngcontent-%COMP%] {
  font-size: 23px;
  font-weight: 800;
  color: rgba(255, 255, 255, .95);
  margin-bottom: 5px;
  letter-spacing: -.3px;
}
.brand-sub[_ngcontent-%COMP%] {
  font-size: 12.5px;
  color: rgba(255, 255, 255, .4);
  letter-spacing: .2px;
}
.brand-divider[_ngcontent-%COMP%] {
  width: 36px;
  height: 2px;
  background:
    linear-gradient(
      90deg,
      rgba(46, 125, 107, .8),
      transparent);
  border-radius: 2px;
  margin: 20px 0 16px;
}
.brand-desc[_ngcontent-%COMP%] {
  font-size: 12px;
  color: rgba(255, 255, 255, .3);
  line-height: 1.6;
  margin-bottom: 28px;
}
.brand-steps[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 16px;
  flex: 1;
}
.step[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 14px;
}
.step-dot[_ngcontent-%COMP%] {
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  border-radius: 10px;
  background: rgba(46, 125, 107, .1);
  border: 1px solid rgba(46, 125, 107, .22);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  color: rgba(93, 212, 176, .55);
  transition:
    background .3s,
    border-color .3s,
    color .3s;
}
.step[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {
  font-size: 12.5px;
  color: rgba(255, 255, 255, .38);
  line-height: 1.4;
  transition: color .3s;
}
.step.step-done[_ngcontent-%COMP%]   .step-dot[_ngcontent-%COMP%] {
  background: rgba(46, 125, 107, .25);
  border-color: rgba(46, 125, 107, .5);
  color: #6ee7c0;
}
.step.step-done[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {
  color: rgba(255, 255, 255, .7);
}
.form-panel[_ngcontent-%COMP%] {
  background: rgba(8, 18, 28, .96);
  backdrop-filter: blur(20px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 44px 40px;
}
.form-panel-inner[_ngcontent-%COMP%] {
  width: 100%;
  max-width: 360px;
}
.fp-header[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  margin-bottom: 28px;
}
.fp-icon[_ngcontent-%COMP%] {
  width: 54px;
  height: 54px;
  border-radius: 15px;
  background: rgba(46, 125, 107, .12);
  border: 1px solid rgba(46, 125, 107, .28);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  color: #5dd4b0;
  margin-bottom: 6px;
}
.fp-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {
  font-size: 21px;
  font-weight: 800;
  color: rgba(255, 255, 255, .92);
  letter-spacing: -.3px;
}
.fp-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  font-size: 12.5px;
  color: rgba(255, 255, 255, .32);
  line-height: 1.5;
}
.success-box[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 14px;
  animation: _ngcontent-%COMP%_fadeUp .4s ease both;
}
@keyframes _ngcontent-%COMP%_fadeUp {
  from {
    opacity: 0;
    transform: translateY(12px);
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
  background: rgba(46, 125, 107, .07);
  border: 1px solid rgba(46, 125, 107, .2);
  border-radius: 14px;
  padding: 24px 20px;
}
.success-icon[_ngcontent-%COMP%] {
  font-size: 42px;
  color: #5dd4b0;
  filter: drop-shadow(0 0 12px rgba(93, 212, 176, .4));
}
.success-inner[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  font-size: 13px;
  color: rgba(255, 255, 255, .55);
  line-height: 1.6;
}
.success-inner[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {
  color: rgba(110, 231, 192, .8);
}
.dev-token-box[_ngcontent-%COMP%] {
  background: rgba(253, 224, 71, .06);
  border: 1px solid rgba(253, 224, 71, .25);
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
  background: rgba(253, 224, 71, .15);
  color: #fde047;
  border: 1px solid rgba(253, 224, 71, .3);
  padding: 3px 10px;
  border-radius: 20px;
  letter-spacing: .5px;
  text-transform: uppercase;
  width: fit-content;
}
.dev-token-box[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  font-size: 11.5px;
  color: rgba(253, 224, 71, .6);
  line-height: 1.5;
}
.dev-token-box[_ngcontent-%COMP%]   code[_ngcontent-%COMP%] {
  display: block;
  font-size: 10.5px;
  word-break: break-all;
  background: rgba(0, 0, 0, .35);
  border: 1px solid rgba(253, 224, 71, .15);
  padding: 8px 12px;
  border-radius: 8px;
  color: rgba(253, 224, 71, .8);
  font-family: "Courier New", monospace;
}
.field-group[_ngcontent-%COMP%] {
  margin-bottom: 20px;
}
.field-label[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 11.5px;
  font-weight: 600;
  color: rgba(255, 255, 255, .5);
  margin-bottom: 8px;
  text-transform: uppercase;
  letter-spacing: .5px;
}
.field-label[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  font-size: 11px;
  color: rgba(46, 125, 107, .7);
}
.field-wrap[_ngcontent-%COMP%] {
  position: relative;
}
.field-input[_ngcontent-%COMP%] {
  width: 100%;
  height: 50px;
  padding: 0 46px 0 16px;
  font-size: 13.5px;
  border: 1.5px solid rgba(255, 255, 255, .07);
  border-radius: 12px;
  background: rgba(255, 255, 255, .04);
  color: rgba(255, 255, 255, .88);
  outline: none;
  transition:
    border-color .2s,
    background .2s,
    box-shadow .2s;
}
.field-input[_ngcontent-%COMP%]:hover {
  border-color: rgba(46, 125, 107, .3);
  background: rgba(255, 255, 255, .05);
}
.field-input[_ngcontent-%COMP%]:focus {
  border-color: rgba(46, 125, 107, .7);
  background: rgba(46, 125, 107, .06);
  box-shadow: 0 0 0 3px rgba(46, 125, 107, .12), 0 0 12px rgba(46, 125, 107, .08);
}
.field-input[_ngcontent-%COMP%]::placeholder {
  color: rgba(255, 255, 255, .18);
}
.field-input[_ngcontent-%COMP%]:-webkit-autofill {
  -webkit-box-shadow: 0 0 0 100px #08121c inset;
  -webkit-text-fill-color: rgba(255, 255, 255, .88);
}
.field-icon[_ngcontent-%COMP%] {
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: rgba(255, 255, 255, .18);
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
  background: rgba(248, 113, 113, .08);
  border: 1px solid rgba(248, 113, 113, .2);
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
  background: rgba(220, 38, 38, .08);
  border: 1px solid rgba(220, 38, 38, .22);
  border-radius: 10px;
  padding: 11px 14px;
  font-size: 12.5px;
  color: #f87171;
  animation: _ngcontent-%COMP%_shakeIn .35s ease;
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
    background-position .4s ease,
    transform .2s,
    box-shadow .25s;
  box-shadow: 0 4px 20px rgba(20, 54, 45, .55), 0 0 0 1px rgba(46, 125, 107, .3);
  letter-spacing: .2px;
  text-decoration: none;
}
.btn-signin[_ngcontent-%COMP%]:hover:not(:disabled) {
  background-position: 0 0;
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(20, 54, 45, .7), 0 0 0 1px rgba(46, 125, 107, .5);
}
.btn-signin[_ngcontent-%COMP%]:active:not(:disabled) {
  transform: translateY(0);
}
.btn-signin[_ngcontent-%COMP%]:disabled {
  opacity: .5;
  cursor: not-allowed;
}
.btn-spinner[_ngcontent-%COMP%] {
  width: 17px;
  height: 17px;
  border: 2px solid rgba(255, 255, 255, .3);
  border-top-color: white;
  border-radius: 50%;
  animation: _ngcontent-%COMP%_spin .65s linear infinite;
  display: inline-block;
  flex-shrink: 0;
}
@keyframes _ngcontent-%COMP%_spin {
  to {
    transform: rotate(360deg);
  }
}
.btn-back[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  margin-top: 12px;
  color: rgba(255, 255, 255, .3);
  font-size: 12.5px;
  font-weight: 500;
  text-decoration: none;
  transition: color .2s;
}
.btn-back[_ngcontent-%COMP%]:hover {
  color: rgba(110, 231, 192, .7);
}
.form-footer[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin-top: 28px;
  padding-top: 18px;
  border-top: 1px solid rgba(255, 255, 255, .05);
  font-size: 10.5px;
  color: rgba(255, 255, 255, .18);
}
.form-footer[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  font-size: 12px;
  color: rgba(46, 125, 107, .5);
}
@media (max-width: 768px) {
  .login-panel[_ngcontent-%COMP%] {
    grid-template-columns: 1fr;
    margin: 16px;
    min-height: auto;
    max-width: 440px;
    border-radius: 24px;
  }
  .brand-panel[_ngcontent-%COMP%] {
    padding: 28px 28px 22px;
  }
  .brand-steps[_ngcontent-%COMP%] {
    display: none;
  }
  .brand-divider[_ngcontent-%COMP%] {
    margin: 14px 0 10px;
  }
  .brand-desc[_ngcontent-%COMP%] {
    display: none;
  }
  .brand-title[_ngcontent-%COMP%] {
    font-size: 19px;
  }
  .form-panel[_ngcontent-%COMP%] {
    padding: 32px 28px;
  }
  .form-panel-inner[_ngcontent-%COMP%] {
    max-width: 100%;
  }
}
@media (max-width: 420px) {
  .login-panel[_ngcontent-%COMP%] {
    margin: 10px;
    border-radius: 20px;
  }
  .brand-panel[_ngcontent-%COMP%] {
    padding: 22px 20px 16px;
  }
  .form-panel[_ngcontent-%COMP%] {
    padding: 24px 20px;
  }
}
@media (max-height: 640px) and (orientation: landscape) {
  .login-panel[_ngcontent-%COMP%] {
    min-height: auto;
    margin: 12px;
  }
  .brand-panel[_ngcontent-%COMP%] {
    padding: 24px 28px;
  }
  .form-panel[_ngcontent-%COMP%] {
    padding: 24px 28px;
  }
  .fp-header[_ngcontent-%COMP%] {
    margin-bottom: 16px;
  }
  .field-group[_ngcontent-%COMP%] {
    margin-bottom: 12px;
  }
}
/*# sourceMappingURL=forgot-password.css.map */`] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ForgotPasswordComponent, [{
    type: Component,
    args: [{ selector: "app-forgot-password", standalone: true, imports: [CommonModule, FormsModule, RouterModule], template: `<div class="login-page">

  <!-- Background (matches admin login) -->
  <div class="login-bg">
    <div class="bg-orb orb-1"></div>
    <div class="bg-orb orb-2"></div>
    <div class="bg-orb orb-3"></div>
    <div class="bg-orb orb-4"></div>
    <div class="bg-hex"></div>
    <div class="bg-spotlight"></div>
    <div class="bg-crosses">
      <span class="cross c1"><i class="bi bi-plus-lg"></i></span>
      <span class="cross c2"><i class="bi bi-plus-lg"></i></span>
      <span class="cross c3"><i class="bi bi-plus-lg"></i></span>
      <span class="cross c4"><i class="bi bi-plus-lg"></i></span>
      <span class="cross c5"><i class="bi bi-plus-lg"></i></span>
      <span class="cross c6"><i class="bi bi-heart-pulse"></i></span>
      <span class="cross c7"><i class="bi bi-shield-heart"></i></span>
    </div>
  </div>

  <!-- Panel -->
  <div class="login-panel">

    <!-- Left brand panel -->
    <div class="brand-panel">
      <div class="brand-logo"><i class="bi bi-shield-heart-fill"></i></div>
      <h1 class="brand-title">PMS Admin Portal</h1>
      <p class="brand-sub">Pampanga Medical Society</p>
      <div class="brand-divider"></div>
      <p class="brand-desc">Secure password recovery for authorized administrators only.</p>
      <div class="brand-steps">
        <div class="step" [class.step-done]="sent">
          <div class="step-dot"><i class="bi" [class.bi-check-lg]="sent" [class.bi-envelope-fill]="!sent"></i></div>
          <span>Enter your admin email</span>
        </div>
        <div class="step" [class.step-done]="sent">
          <div class="step-dot"><i class="bi bi-inbox-fill"></i></div>
          <span>Check your inbox for the reset link</span>
        </div>
        <div class="step">
          <div class="step-dot"><i class="bi bi-key-fill"></i></div>
          <span>Set a new password</span>
        </div>
      </div>
    </div>

    <!-- Right form panel -->
    <div class="form-panel">
      <div class="form-panel-inner">

        <div class="fp-header">
          <div class="fp-icon">
            <i class="bi" [class.bi-envelope-check-fill]="sent" [class.bi-lock-fill]="!sent"></i>
          </div>
          <h2>{{ sent ? 'Email Sent!' : 'Forgot Password?' }}</h2>
          <p>{{ sent ? 'Check your inbox for the reset link' : 'Enter your admin email and we\\'ll send a reset link' }}</p>
        </div>

        <!-- Success state -->
        <div class="success-box" *ngIf="sent">
          <div class="success-inner">
            <i class="bi bi-envelope-check-fill success-icon"></i>
            <p>If <strong>{{ email }}</strong> is registered as an admin, a password reset link has been sent.</p>
          </div>

          <!-- Dev token (only visible in dev/no-SMTP mode) -->
          <div class="dev-token-box" *ngIf="devToken">
            <div class="dev-badge"><i class="bi bi-code-slash"></i> DEV MODE</div>
            <p>No email server configured. Use this token to reset:</p>
            <code>{{ devToken }}</code>
            <a [routerLink]="['/admin/reset-password']" [queryParams]="{ token: devToken }" class="btn-signin">
              <i class="bi bi-key-fill"></i> Reset Password Now
            </a>
          </div>

          <a routerLink="/admin/login" class="btn-back">
            <i class="bi bi-arrow-left"></i> Back to Admin Login
          </a>
        </div>

        <!-- Form state -->
        <form (ngSubmit)="onSubmit()" *ngIf="!sent" #forgotForm="ngForm">

          <div class="field-group">
            <label class="field-label">
              <i class="bi bi-envelope-fill"></i> Admin Email Address
            </label>
            <div class="field-wrap">
              <input
                type="email"
                class="field-input"
                [(ngModel)]="email"
                name="email"
                #emailField="ngModel"
                required
                email
                placeholder="admin@pampangamedical.org"
                autocomplete="email"
              />
              <i class="bi bi-person-badge field-icon"></i>
            </div>
            <div class="field-error" *ngIf="emailField.invalid && emailField.touched">
              <i class="bi bi-exclamation-circle-fill"></i>
              <span *ngIf="emailField.errors?.['required']">Email is required</span>
              <span *ngIf="emailField.errors?.['email']">Enter a valid email address</span>
            </div>
          </div>

          <div class="alert-error" *ngIf="errorMessage">
            <i class="bi bi-shield-exclamation"></i>
            <span>{{ errorMessage }}</span>
          </div>

          <button type="submit" class="btn-signin" [disabled]="forgotForm.invalid || isLoading">
            <span class="btn-spinner" *ngIf="isLoading"></span>
            <i class="bi bi-send-fill" *ngIf="!isLoading"></i>
            {{ isLoading ? 'Sending\u2026' : 'Send Reset Link' }}
          </button>

          <a routerLink="/admin/login" class="btn-back">
            <i class="bi bi-arrow-left"></i> Back to Admin Login
          </a>

        </form>

        <div class="form-footer">
          <i class="bi bi-shield-lock-fill"></i>
          &copy; {{ currentYear }} Pampanga Medical Society
        </div>

      </div>
    </div>
  </div>
</div>
`, styles: [`/* src/app/pages/admin/auth/forgot-password/forgot-password.css */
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
.login-page {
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
.login-bg {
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
  width: 700px;
  height: 700px;
  background:
    radial-gradient(
      circle at 40% 40%,
      rgba(20, 54, 45, .75) 0%,
      rgba(14, 42, 35, .4) 50%,
      transparent 70%);
  top: -220px;
  left: -180px;
  animation-duration: 16s;
}
.orb-2 {
  width: 550px;
  height: 550px;
  background:
    radial-gradient(
      circle at 60% 60%,
      rgba(46, 125, 107, .5) 0%,
      rgba(20, 54, 45, .25) 55%,
      transparent 70%);
  bottom: -160px;
  right: -120px;
  animation-duration: 12s;
  animation-delay: -6s;
}
.orb-3 {
  width: 380px;
  height: 380px;
  background:
    radial-gradient(
      circle,
      rgba(10, 80, 60, .4) 0%,
      transparent 65%);
  top: 30%;
  left: 55%;
  animation-duration: 20s;
  animation-delay: -10s;
}
.orb-4 {
  width: 280px;
  height: 280px;
  background:
    radial-gradient(
      circle,
      rgba(30, 100, 80, .3) 0%,
      transparent 70%);
  top: 10%;
  right: 30%;
  animation-duration: 14s;
  animation-delay: -3s;
}
@keyframes orbDrift {
  0% {
    transform: translate(0, 0) scale(1);
  }
  33% {
    transform: translate(18px, -14px) scale(1.04);
  }
  66% {
    transform: translate(-12px, 20px) scale(.97);
  }
  100% {
    transform: translate(22px, 8px) scale(1.06);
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
  width: 1100px;
  height: 700px;
  background:
    radial-gradient(
      ellipse at center,
      rgba(20, 54, 45, .22) 0%,
      rgba(46, 125, 107, .08) 40%,
      transparent 70%);
  border-radius: 50%;
  animation: spotPulse 6s ease-in-out infinite alternate;
}
@keyframes spotPulse {
  from {
    opacity: .7;
    transform: translate(-50%, -50%) scale(1);
  }
  to {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1.08);
  }
}
.bg-crosses {
  position: absolute;
  inset: 0;
}
.cross {
  position: absolute;
  color: rgba(46, 125, 107, 0.18);
  animation: floatCross linear infinite;
  font-size: 20px;
  line-height: 1;
}
.c1 {
  top: 8%;
  left: 6%;
  font-size: 14px;
  animation-duration: 20s;
  animation-delay: 0s;
}
.c2 {
  top: 18%;
  right: 8%;
  font-size: 22px;
  animation-duration: 26s;
  animation-delay: -8s;
}
.c3 {
  top: 60%;
  left: 4%;
  font-size: 11px;
  animation-duration: 18s;
  animation-delay: -4s;
}
.c4 {
  bottom: 12%;
  left: 14%;
  font-size: 18px;
  animation-duration: 24s;
  animation-delay: -12s;
}
.c5 {
  bottom: 20%;
  right: 6%;
  font-size: 13px;
  animation-duration: 22s;
  animation-delay: -6s;
}
.c6 {
  top: 40%;
  left: 2%;
  font-size: 20px;
  animation-duration: 30s;
  animation-delay: -15s;
  color: rgba(46, 125, 107, .12);
}
.c7 {
  top: 75%;
  right: 3%;
  font-size: 18px;
  animation-duration: 28s;
  animation-delay: -20s;
  color: rgba(46, 125, 107, .10);
}
@keyframes floatCross {
  0% {
    transform: translateY(0) rotate(0deg);
    opacity: .5;
  }
  25% {
    transform: translateY(-18px) rotate(8deg);
    opacity: .9;
  }
  50% {
    transform: translateY(-8px) rotate(-4deg);
    opacity: .6;
  }
  75% {
    transform: translateY(-24px) rotate(6deg);
    opacity: .85;
  }
  100% {
    transform: translateY(0) rotate(0deg);
    opacity: .5;
  }
}
.login-bg::after {
  content: "";
  position: absolute;
  inset: 0;
  background:
    radial-gradient(
      ellipse at 50% 50%,
      transparent 35%,
      rgba(2, 12, 16, .55) 100%);
  pointer-events: none;
}
.login-panel {
  position: relative;
  z-index: 10;
  display: grid;
  grid-template-columns: 1fr 1fr;
  width: 100%;
  max-width: 980px;
  min-height: 580px;
  border-radius: 28px;
  overflow: hidden;
  box-shadow:
    0 40px 80px rgba(0, 0, 0, .65),
    0 0 0 1px rgba(255, 255, 255, .07),
    inset 0 1px 0 rgba(255, 255, 255, .05);
  margin: 24px;
  animation: panelIn .7s cubic-bezier(.2, .9, .4, 1.1) both;
}
@keyframes panelIn {
  from {
    opacity: 0;
    transform: translateY(32px) scale(.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
.brand-panel {
  background:
    linear-gradient(
      160deg,
      #0a1f18 0%,
      #0f2d22 30%,
      #133528 60%,
      #0d2820 100%);
  padding: 48px 40px;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
  border-right: 1px solid rgba(46, 125, 107, .2);
}
.brand-panel::before {
  content: "";
  position: absolute;
  top: -80px;
  right: -80px;
  width: 300px;
  height: 300px;
  background:
    radial-gradient(
      circle,
      rgba(46, 125, 107, .18) 0%,
      transparent 65%);
  pointer-events: none;
}
.brand-panel::after {
  content: "";
  position: absolute;
  bottom: -60px;
  left: -60px;
  width: 240px;
  height: 240px;
  background:
    radial-gradient(
      circle,
      rgba(20, 54, 45, .35) 0%,
      transparent 65%);
  pointer-events: none;
}
.brand-logo {
  width: 72px;
  height: 72px;
  border-radius: 20px;
  background:
    linear-gradient(
      135deg,
      rgba(46, 125, 107, .25),
      rgba(20, 54, 45, .4));
  border: 1px solid rgba(46, 125, 107, .35);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32px;
  color: #6ee7c0;
  margin-bottom: 20px;
  box-shadow:
    0 8px 24px rgba(0, 0, 0, .4),
    0 0 0 1px rgba(46, 125, 107, .2),
    inset 0 1px 0 rgba(255, 255, 255, .06);
}
.brand-title {
  font-size: 23px;
  font-weight: 800;
  color: rgba(255, 255, 255, .95);
  margin-bottom: 5px;
  letter-spacing: -.3px;
}
.brand-sub {
  font-size: 12.5px;
  color: rgba(255, 255, 255, .4);
  letter-spacing: .2px;
}
.brand-divider {
  width: 36px;
  height: 2px;
  background:
    linear-gradient(
      90deg,
      rgba(46, 125, 107, .8),
      transparent);
  border-radius: 2px;
  margin: 20px 0 16px;
}
.brand-desc {
  font-size: 12px;
  color: rgba(255, 255, 255, .3);
  line-height: 1.6;
  margin-bottom: 28px;
}
.brand-steps {
  display: flex;
  flex-direction: column;
  gap: 16px;
  flex: 1;
}
.step {
  display: flex;
  align-items: center;
  gap: 14px;
}
.step-dot {
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  border-radius: 10px;
  background: rgba(46, 125, 107, .1);
  border: 1px solid rgba(46, 125, 107, .22);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  color: rgba(93, 212, 176, .55);
  transition:
    background .3s,
    border-color .3s,
    color .3s;
}
.step span {
  font-size: 12.5px;
  color: rgba(255, 255, 255, .38);
  line-height: 1.4;
  transition: color .3s;
}
.step.step-done .step-dot {
  background: rgba(46, 125, 107, .25);
  border-color: rgba(46, 125, 107, .5);
  color: #6ee7c0;
}
.step.step-done span {
  color: rgba(255, 255, 255, .7);
}
.form-panel {
  background: rgba(8, 18, 28, .96);
  backdrop-filter: blur(20px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 44px 40px;
}
.form-panel-inner {
  width: 100%;
  max-width: 360px;
}
.fp-header {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  margin-bottom: 28px;
}
.fp-icon {
  width: 54px;
  height: 54px;
  border-radius: 15px;
  background: rgba(46, 125, 107, .12);
  border: 1px solid rgba(46, 125, 107, .28);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  color: #5dd4b0;
  margin-bottom: 6px;
}
.fp-header h2 {
  font-size: 21px;
  font-weight: 800;
  color: rgba(255, 255, 255, .92);
  letter-spacing: -.3px;
}
.fp-header p {
  font-size: 12.5px;
  color: rgba(255, 255, 255, .32);
  line-height: 1.5;
}
.success-box {
  display: flex;
  flex-direction: column;
  gap: 14px;
  animation: fadeUp .4s ease both;
}
@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(12px);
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
  background: rgba(46, 125, 107, .07);
  border: 1px solid rgba(46, 125, 107, .2);
  border-radius: 14px;
  padding: 24px 20px;
}
.success-icon {
  font-size: 42px;
  color: #5dd4b0;
  filter: drop-shadow(0 0 12px rgba(93, 212, 176, .4));
}
.success-inner p {
  font-size: 13px;
  color: rgba(255, 255, 255, .55);
  line-height: 1.6;
}
.success-inner strong {
  color: rgba(110, 231, 192, .8);
}
.dev-token-box {
  background: rgba(253, 224, 71, .06);
  border: 1px solid rgba(253, 224, 71, .25);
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
  background: rgba(253, 224, 71, .15);
  color: #fde047;
  border: 1px solid rgba(253, 224, 71, .3);
  padding: 3px 10px;
  border-radius: 20px;
  letter-spacing: .5px;
  text-transform: uppercase;
  width: fit-content;
}
.dev-token-box p {
  font-size: 11.5px;
  color: rgba(253, 224, 71, .6);
  line-height: 1.5;
}
.dev-token-box code {
  display: block;
  font-size: 10.5px;
  word-break: break-all;
  background: rgba(0, 0, 0, .35);
  border: 1px solid rgba(253, 224, 71, .15);
  padding: 8px 12px;
  border-radius: 8px;
  color: rgba(253, 224, 71, .8);
  font-family: "Courier New", monospace;
}
.field-group {
  margin-bottom: 20px;
}
.field-label {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 11.5px;
  font-weight: 600;
  color: rgba(255, 255, 255, .5);
  margin-bottom: 8px;
  text-transform: uppercase;
  letter-spacing: .5px;
}
.field-label i {
  font-size: 11px;
  color: rgba(46, 125, 107, .7);
}
.field-wrap {
  position: relative;
}
.field-input {
  width: 100%;
  height: 50px;
  padding: 0 46px 0 16px;
  font-size: 13.5px;
  border: 1.5px solid rgba(255, 255, 255, .07);
  border-radius: 12px;
  background: rgba(255, 255, 255, .04);
  color: rgba(255, 255, 255, .88);
  outline: none;
  transition:
    border-color .2s,
    background .2s,
    box-shadow .2s;
}
.field-input:hover {
  border-color: rgba(46, 125, 107, .3);
  background: rgba(255, 255, 255, .05);
}
.field-input:focus {
  border-color: rgba(46, 125, 107, .7);
  background: rgba(46, 125, 107, .06);
  box-shadow: 0 0 0 3px rgba(46, 125, 107, .12), 0 0 12px rgba(46, 125, 107, .08);
}
.field-input::placeholder {
  color: rgba(255, 255, 255, .18);
}
.field-input:-webkit-autofill {
  -webkit-box-shadow: 0 0 0 100px #08121c inset;
  -webkit-text-fill-color: rgba(255, 255, 255, .88);
}
.field-icon {
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: rgba(255, 255, 255, .18);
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
  background: rgba(248, 113, 113, .08);
  border: 1px solid rgba(248, 113, 113, .2);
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
  background: rgba(220, 38, 38, .08);
  border: 1px solid rgba(220, 38, 38, .22);
  border-radius: 10px;
  padding: 11px 14px;
  font-size: 12.5px;
  color: #f87171;
  animation: shakeIn .35s ease;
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
    background-position .4s ease,
    transform .2s,
    box-shadow .25s;
  box-shadow: 0 4px 20px rgba(20, 54, 45, .55), 0 0 0 1px rgba(46, 125, 107, .3);
  letter-spacing: .2px;
  text-decoration: none;
}
.btn-signin:hover:not(:disabled) {
  background-position: 0 0;
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(20, 54, 45, .7), 0 0 0 1px rgba(46, 125, 107, .5);
}
.btn-signin:active:not(:disabled) {
  transform: translateY(0);
}
.btn-signin:disabled {
  opacity: .5;
  cursor: not-allowed;
}
.btn-spinner {
  width: 17px;
  height: 17px;
  border: 2px solid rgba(255, 255, 255, .3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin .65s linear infinite;
  display: inline-block;
  flex-shrink: 0;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
.btn-back {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  margin-top: 12px;
  color: rgba(255, 255, 255, .3);
  font-size: 12.5px;
  font-weight: 500;
  text-decoration: none;
  transition: color .2s;
}
.btn-back:hover {
  color: rgba(110, 231, 192, .7);
}
.form-footer {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin-top: 28px;
  padding-top: 18px;
  border-top: 1px solid rgba(255, 255, 255, .05);
  font-size: 10.5px;
  color: rgba(255, 255, 255, .18);
}
.form-footer i {
  font-size: 12px;
  color: rgba(46, 125, 107, .5);
}
@media (max-width: 768px) {
  .login-panel {
    grid-template-columns: 1fr;
    margin: 16px;
    min-height: auto;
    max-width: 440px;
    border-radius: 24px;
  }
  .brand-panel {
    padding: 28px 28px 22px;
  }
  .brand-steps {
    display: none;
  }
  .brand-divider {
    margin: 14px 0 10px;
  }
  .brand-desc {
    display: none;
  }
  .brand-title {
    font-size: 19px;
  }
  .form-panel {
    padding: 32px 28px;
  }
  .form-panel-inner {
    max-width: 100%;
  }
}
@media (max-width: 420px) {
  .login-panel {
    margin: 10px;
    border-radius: 20px;
  }
  .brand-panel {
    padding: 22px 20px 16px;
  }
  .form-panel {
    padding: 24px 20px;
  }
}
@media (max-height: 640px) and (orientation: landscape) {
  .login-panel {
    min-height: auto;
    margin: 12px;
  }
  .brand-panel {
    padding: 24px 28px;
  }
  .form-panel {
    padding: 24px 28px;
  }
  .fp-header {
    margin-bottom: 16px;
  }
  .field-group {
    margin-bottom: 12px;
  }
}
/*# sourceMappingURL=forgot-password.css.map */
`] }]
  }], () => [{ type: HttpClient }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ForgotPasswordComponent, { className: "ForgotPasswordComponent", filePath: "app/pages/admin/auth/forgot-password/forgot-password.ts", lineNumber: 15 });
})();
export {
  ForgotPasswordComponent
};
//# sourceMappingURL=chunk-OQHOJHUP.js.map
