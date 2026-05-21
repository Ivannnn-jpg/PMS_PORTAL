import {
  AuthService
} from "./chunk-RE6FPQOA.js";
import {
  TokenService
} from "./chunk-RLOKVC3F.js";
import {
  Router,
  RouterLink,
  RouterModule
} from "./chunk-P42OOR57.js";
import {
  CheckboxControlValueAccessor,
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
import "./chunk-ISJUEPJY.js";
import "./chunk-OZNHZY64.js";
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

// src/app/pages/admin/auth/login/login.ts
function LoginComponent_div_86_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Email is required");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_div_86_span_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Enter a valid email");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_div_86_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 64);
    \u0275\u0275element(1, "i", 65);
    \u0275\u0275template(2, LoginComponent_div_86_span_2_Template, 2, 0, "span", 66)(3, LoginComponent_div_86_span_3_Template, 2, 0, "span", 66);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const emailField_r2 = \u0275\u0275reference(84);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", emailField_r2.errors == null ? null : emailField_r2.errors["required"]);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", emailField_r2.errors == null ? null : emailField_r2.errors["email"]);
  }
}
function LoginComponent_div_95_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 64);
    \u0275\u0275element(1, "i", 65);
    \u0275\u0275text(2, " Password is required ");
    \u0275\u0275elementEnd();
  }
}
function LoginComponent_span_104_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 67);
  }
}
function LoginComponent_i_105_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 68);
  }
}
function LoginComponent_div_107_Template(rf, ctx) {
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
var LoginComponent = class _LoginComponent {
  authService;
  tokenService;
  router;
  email = "";
  password = "";
  rememberMe = false;
  isLoading = false;
  errorMessage = "";
  showPassword = false;
  currentYear = (/* @__PURE__ */ new Date()).getFullYear();
  constructor(authService, tokenService, router) {
    this.authService = authService;
    this.tokenService = tokenService;
    this.router = router;
  }
  STORAGE_KEY = "admin_remember_email";
  ngOnInit() {
    if (this.tokenService.isValid()) {
      const user = this.tokenService.getUser();
      if (user?.role === "admin") {
        this.router.navigate(["/admin/dashboard"]);
      }
    }
    const saved = localStorage.getItem(this.STORAGE_KEY);
    if (saved) {
      this.email = saved;
      this.rememberMe = true;
    }
  }
  togglePassword() {
    this.showPassword = !this.showPassword;
  }
  onSubmit() {
    if (!this.email || !this.password)
      return;
    this.isLoading = true;
    this.errorMessage = "";
    this.authService.login({ email: this.email, password: this.password }).subscribe({
      next: () => {
        const user = this.tokenService.getUser();
        if (user?.role !== "admin") {
          this.tokenService.clearAll();
          this.errorMessage = "Access denied. Admin credentials required.";
          this.isLoading = false;
          return;
        }
        if (this.rememberMe) {
          localStorage.setItem(this.STORAGE_KEY, this.email);
        } else {
          localStorage.removeItem(this.STORAGE_KEY);
        }
        this.router.navigate(["/admin/dashboard"]);
      },
      error: (err) => {
        this.errorMessage = err.error?.message || "Invalid email or password. Please try again.";
        this.isLoading = false;
      }
    });
  }
  static \u0275fac = function LoginComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LoginComponent)(\u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(TokenService), \u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LoginComponent, selectors: [["app-login"]], decls: 111, vars: 16, consts: [["loginForm", "ngForm"], ["emailField", "ngModel"], ["passwordField", "ngModel"], [1, "login-page"], [1, "login-bg"], [1, "bg-orb", "orb-1"], [1, "bg-orb", "orb-2"], [1, "bg-orb", "orb-3"], [1, "bg-orb", "orb-4"], [1, "bg-hex"], [1, "bg-spotlight"], [1, "bg-crosses"], [1, "cross", "c1"], [1, "bi", "bi-plus-lg"], [1, "cross", "c2"], [1, "cross", "c3"], [1, "cross", "c4"], [1, "cross", "c5"], [1, "cross", "c6"], [1, "bi", "bi-heart-pulse"], [1, "cross", "c7"], [1, "bi", "bi-shield-heart"], ["viewBox", "0 0 1440 120", "preserveAspectRatio", "none", "xmlns", "http://www.w3.org/2000/svg", 1, "bg-ecg"], ["d", "\n        M-60,60 L120,60 L148,60 L162,30 L176,90 L190,8 L204,90 L218,60 L400,60\n        L428,60 L442,30 L456,90 L470,8 L484,90 L498,60 L680,60\n        L708,60 L722,30 L736,90 L750,8 L764,90 L778,60 L960,60\n        L988,60 L1002,30 L1016,90 L1030,8 L1044,90 L1058,60 L1240,60\n        L1268,60 L1282,30 L1296,90 L1310,8 L1324,90 L1338,60 L1500,60\n      ", 1, "ecg-path"], [1, "login-panel"], [1, "brand-panel"], [1, "brand-logo"], ["src", "assets/images/brand/pms.png", "alt", "Pampanga Medical Society", 1, "brand-logo-img"], [1, "brand-title"], [1, "brand-sub"], [1, "brand-divider"], [1, "brand-features"], [1, "feat-icon"], [1, "bi", "bi-people-fill"], [1, "bi", "bi-ballot-fill"], [1, "bi", "bi-journal-check"], [1, "brand-badges"], [1, "brand-badge"], [1, "form-panel"], [1, "form-card"], [1, "form-header"], [1, "form-icon"], [1, "bi", "bi-lock-fill"], [3, "ngSubmit"], [1, "form-group"], ["for", "email"], [1, "bi", "bi-envelope-fill"], [1, "input-wrap"], ["id", "email", "type", "email", "name", "email", "required", "", "email", "", "autofocus", "", "placeholder", "admin@pampangamedical.org", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "bi", "bi-person-circle", "input-icon"], ["class", "field-error", 4, "ngIf"], ["for", "password"], ["id", "password", "name", "password", "required", "", "placeholder", "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", 1, "form-control", 3, "ngModelChange", "type", "ngModel"], [1, "bi", "toggle-pwd", 3, "click"], [1, "form-options"], [1, "remember-label"], ["type", "checkbox", "name", "rememberMe", 3, "ngModelChange", "ngModel"], ["routerLink", "/admin/forgot-password", 1, "forgot-link"], ["type", "submit", 1, "btn-signin", 3, "disabled"], ["class", "btn-spinner", 4, "ngIf"], ["class", "bi bi-box-arrow-in-right", 4, "ngIf"], ["class", "alert-error", 4, "ngIf"], [1, "form-footer"], [1, "bi", "bi-shield-lock-fill"], [1, "field-error"], [1, "bi", "bi-exclamation-circle-fill"], [4, "ngIf"], [1, "btn-spinner"], [1, "bi", "bi-box-arrow-in-right"], [1, "alert-error"], [1, "bi", "bi-shield-exclamation"]], template: function LoginComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div", 3)(1, "div", 4);
      \u0275\u0275element(2, "div", 5)(3, "div", 6)(4, "div", 7)(5, "div", 8)(6, "div", 9)(7, "div", 10);
      \u0275\u0275elementStart(8, "div", 11)(9, "span", 12);
      \u0275\u0275element(10, "i", 13);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "span", 14);
      \u0275\u0275element(12, "i", 13);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "span", 15);
      \u0275\u0275element(14, "i", 13);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "span", 16);
      \u0275\u0275element(16, "i", 13);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "span", 17);
      \u0275\u0275element(18, "i", 13);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "span", 18);
      \u0275\u0275element(20, "i", 19);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "span", 20);
      \u0275\u0275element(22, "i", 21);
      \u0275\u0275elementEnd()();
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(23, "svg", 22);
      \u0275\u0275element(24, "path", 23);
      \u0275\u0275elementEnd()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(25, "div", 24)(26, "div", 25)(27, "div", 26);
      \u0275\u0275element(28, "img", 27);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(29, "h1", 28);
      \u0275\u0275text(30, "PMS Admin Portal");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(31, "p", 29);
      \u0275\u0275text(32, "Pampanga Medical Society");
      \u0275\u0275elementEnd();
      \u0275\u0275element(33, "div", 30);
      \u0275\u0275elementStart(34, "ul", 31)(35, "li")(36, "div", 32);
      \u0275\u0275element(37, "i", 33);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(38, "div")(39, "strong");
      \u0275\u0275text(40, "Member Management");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(41, "span");
      \u0275\u0275text(42, "Manage doctor profiles, dues, and CPD records");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(43, "li")(44, "div", 32);
      \u0275\u0275element(45, "i", 34);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(46, "div")(47, "strong");
      \u0275\u0275text(48, "Elections & Surveys");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(49, "span");
      \u0275\u0275text(50, "Run elections and gather member feedback");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(51, "li")(52, "div", 32);
      \u0275\u0275element(53, "i", 35);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(54, "div")(55, "strong");
      \u0275\u0275text(56, "CPD Compliance");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(57, "span");
      \u0275\u0275text(58, "Track and verify continuing education records");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(59, "div", 36)(60, "span", 37);
      \u0275\u0275text(61, "PRC Accredited");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(62, "span", 37);
      \u0275\u0275text(63, "PMA Affiliated");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(64, "span", 37);
      \u0275\u0275text(65, "DOH Registered");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(66, "div", 38)(67, "div", 39)(68, "div", 40)(69, "div", 41);
      \u0275\u0275element(70, "i", 42);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(71, "div")(72, "h2");
      \u0275\u0275text(73, "Admin Sign In");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(74, "p");
      \u0275\u0275text(75, "Authorized personnel only");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(76, "form", 43, 0);
      \u0275\u0275listener("ngSubmit", function LoginComponent_Template_form_ngSubmit_76_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onSubmit());
      });
      \u0275\u0275elementStart(78, "div", 44)(79, "label", 45);
      \u0275\u0275element(80, "i", 46);
      \u0275\u0275text(81, " Email Address");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(82, "div", 47)(83, "input", 48, 1);
      \u0275\u0275twoWayListener("ngModelChange", function LoginComponent_Template_input_ngModelChange_83_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.email, $event) || (ctx.email = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275element(85, "i", 49);
      \u0275\u0275elementEnd();
      \u0275\u0275template(86, LoginComponent_div_86_Template, 4, 2, "div", 50);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(87, "div", 44)(88, "label", 51);
      \u0275\u0275element(89, "i", 42);
      \u0275\u0275text(90, " Password");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(91, "div", 47)(92, "input", 52, 2);
      \u0275\u0275twoWayListener("ngModelChange", function LoginComponent_Template_input_ngModelChange_92_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.password, $event) || (ctx.password = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(94, "i", 53);
      \u0275\u0275listener("click", function LoginComponent_Template_i_click_94_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.togglePassword());
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275template(95, LoginComponent_div_95_Template, 3, 0, "div", 50);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(96, "div", 54)(97, "label", 55)(98, "input", 56);
      \u0275\u0275twoWayListener("ngModelChange", function LoginComponent_Template_input_ngModelChange_98_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.rememberMe, $event) || (ctx.rememberMe = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(99, "span");
      \u0275\u0275text(100, "Remember me");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(101, "a", 57);
      \u0275\u0275text(102, "Forgot password?");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(103, "button", 58);
      \u0275\u0275template(104, LoginComponent_span_104_Template, 1, 0, "span", 59)(105, LoginComponent_i_105_Template, 1, 0, "i", 60);
      \u0275\u0275text(106);
      \u0275\u0275elementEnd();
      \u0275\u0275template(107, LoginComponent_div_107_Template, 4, 1, "div", 61);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(108, "div", 62);
      \u0275\u0275element(109, "i", 63);
      \u0275\u0275text(110);
      \u0275\u0275elementEnd()()()()();
    }
    if (rf & 2) {
      const loginForm_r4 = \u0275\u0275reference(77);
      const emailField_r2 = \u0275\u0275reference(84);
      const passwordField_r5 = \u0275\u0275reference(93);
      \u0275\u0275advance(83);
      \u0275\u0275twoWayProperty("ngModel", ctx.email);
      \u0275\u0275advance(3);
      \u0275\u0275property("ngIf", emailField_r2.invalid && emailField_r2.touched);
      \u0275\u0275advance(6);
      \u0275\u0275property("type", ctx.showPassword ? "text" : "password");
      \u0275\u0275twoWayProperty("ngModel", ctx.password);
      \u0275\u0275advance(2);
      \u0275\u0275classProp("bi-eye", !ctx.showPassword)("bi-eye-slash", ctx.showPassword);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", passwordField_r5.invalid && passwordField_r5.touched);
      \u0275\u0275advance(3);
      \u0275\u0275twoWayProperty("ngModel", ctx.rememberMe);
      \u0275\u0275advance(5);
      \u0275\u0275property("disabled", loginForm_r4.invalid || ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.isLoading ? "Signing in\u2026" : "Sign In", " ");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.errorMessage);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" \xA9 ", ctx.currentYear, " Pampanga Medical Society \u2014 Secure Admin Access ");
    }
  }, dependencies: [CommonModule, NgIf, FormsModule, \u0275NgNoValidate, DefaultValueAccessor, CheckboxControlValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, EmailValidator, NgModel, NgForm, RouterModule, RouterLink], styles: [`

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
      rgba(20, 54, 45, 0.75) 0%,
      rgba(14, 42, 35, 0.4) 50%,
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
      rgba(46, 125, 107, 0.5) 0%,
      rgba(20, 54, 45, 0.25) 55%,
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
      rgba(10, 80, 60, 0.4) 0%,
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
      rgba(30, 100, 80, 0.3) 0%,
      transparent 70%);
  top: 10%;
  right: 30%;
  animation-duration: 14s;
  animation-delay: -3s;
}
@keyframes _ngcontent-%COMP%_orbDrift {
  0% {
    transform: translate(0px, 0px) scale(1);
  }
  33% {
    transform: translate(18px, -14px) scale(1.04);
  }
  66% {
    transform: translate(-12px, 20px) scale(0.97);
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
  opacity: 1;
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
      rgba(20, 54, 45, 0.22) 0%,
      rgba(46, 125, 107, 0.08) 40%,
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
  color: rgba(46, 125, 107, 0.12);
}
.c7[_ngcontent-%COMP%] {
  top: 75%;
  right: 3%;
  font-size: 18px;
  animation-duration: 28s;
  animation-delay: -20s;
  color: rgba(46, 125, 107, 0.10);
}
@keyframes _ngcontent-%COMP%_floatCross {
  0% {
    transform: translateY(0px) rotate(0deg);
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
    transform: translateY(0px) rotate(0deg);
    opacity: .5;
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
    opacity: .6;
  }
  100% {
    stroke-dashoffset: -600;
    opacity: 0;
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
      rgba(2, 12, 16, 0.55) 100%);
  pointer-events: none;
}
.login-panel[_ngcontent-%COMP%] {
  position: relative;
  z-index: 10;
  display: grid;
  grid-template-columns: 1fr 1fr;
  width: 100%;
  max-width: 980px;
  min-height: 600px;
  border-radius: 28px;
  overflow: hidden;
  box-shadow:
    0 40px 80px rgba(0, 0, 0, 0.65),
    0 0 0 1px rgba(255, 255, 255, 0.07),
    inset 0 1px 0 rgba(255, 255, 255, 0.05);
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
  align-items: center;
  text-align: center;
  position: relative;
  overflow: hidden;
  border-right: 1px solid rgba(46, 125, 107, 0.2);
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
      rgba(46, 125, 107, 0.18) 0%,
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
      rgba(20, 54, 45, 0.35) 0%,
      transparent 65%);
  pointer-events: none;
}
.brand-logo[_ngcontent-%COMP%] {
  width: 80px;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
  animation: _ngcontent-%COMP%_logoGlow 5s ease-in-out infinite alternate;
}
@keyframes _ngcontent-%COMP%_logoGlow {
  from {
    filter: drop-shadow(0 0 8px rgba(0, 200, 140, 0.4));
  }
  to {
    filter: drop-shadow(0 0 20px rgba(0, 200, 140, 0.75));
  }
}
.brand-logo-img[_ngcontent-%COMP%] {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
  mix-blend-mode: screen;
}
.brand-title[_ngcontent-%COMP%] {
  font-size: 23px;
  font-weight: 800;
  color: rgba(255, 255, 255, 0.95);
  margin-bottom: 5px;
  letter-spacing: -.3px;
}
.brand-sub[_ngcontent-%COMP%] {
  font-size: 12.5px;
  color: rgba(255, 255, 255, 0.4);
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
  margin: 24px 0;
}
.brand-features[_ngcontent-%COMP%] {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 20px;
  flex: 1;
}
.brand-features[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {
  display: flex;
  align-items: flex-start;
  gap: 14px;
}
.brand-features[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {
  display: block;
  font-size: 13px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.85);
  margin-bottom: 3px;
}
.brand-features[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {
  font-size: 11.5px;
  color: rgba(255, 255, 255, 0.38);
  line-height: 1.5;
}
.feat-icon[_ngcontent-%COMP%] {
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  border-radius: 10px;
  background: rgba(46, 125, 107, 0.14);
  border: 1px solid rgba(46, 125, 107, 0.25);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 15px;
  color: #5dd4b0;
  margin-top: 1px;
  transition: background .2s, border-color .2s;
}
.brand-features[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:hover   .feat-icon[_ngcontent-%COMP%] {
  background: rgba(46, 125, 107, 0.25);
  border-color: rgba(46, 125, 107, 0.5);
}
.brand-badges[_ngcontent-%COMP%] {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: 28px;
  padding-top: 20px;
  border-top: 1px solid rgba(255, 255, 255, .07);
}
.brand-badge[_ngcontent-%COMP%] {
  font-size: 10px;
  font-weight: 700;
  padding: 4px 12px;
  border-radius: 20px;
  background: rgba(46, 125, 107, 0.12);
  border: 1px solid rgba(46, 125, 107, 0.28);
  color: rgba(110, 210, 180, 0.7);
  letter-spacing: .4px;
  text-transform: uppercase;
}
.form-panel[_ngcontent-%COMP%] {
  background: rgba(8, 18, 28, 0.96);
  backdrop-filter: blur(20px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 44px 40px;
}
.form-card[_ngcontent-%COMP%] {
  width: 100%;
  max-width: 360px;
}
.form-header[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 32px;
}
.form-icon[_ngcontent-%COMP%] {
  width: 50px;
  height: 50px;
  flex-shrink: 0;
  border-radius: 14px;
  background: rgba(46, 125, 107, 0.12);
  border: 1px solid rgba(46, 125, 107, 0.28);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  color: #5dd4b0;
}
.form-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {
  font-size: 20px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.92);
  margin-bottom: 3px;
}
.form-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.3);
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
  letter-spacing: .5px;
}
.form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  font-size: 11px;
  color: rgba(46, 125, 107, .7);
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
    border-color .2s,
    background .2s,
    box-shadow .2s;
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
  -webkit-text-fill-color: rgba(255, 255, 255, .88);
}
.input-icon[_ngcontent-%COMP%] {
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: rgba(255, 255, 255, .18);
  font-size: 18px;
  pointer-events: none;
}
.toggle-pwd[_ngcontent-%COMP%] {
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: rgba(255, 255, 255, .25);
  font-size: 18px;
  cursor: pointer;
  z-index: 5;
  transition: color .2s;
}
.toggle-pwd[_ngcontent-%COMP%]:hover {
  color: rgba(110, 210, 180, .8);
}
.field-error[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  color: #f87171;
  margin-top: 7px;
  background: rgba(248, 113, 113, 0.08);
  border: 1px solid rgba(248, 113, 113, .2);
  padding: 5px 10px;
  border-radius: 8px;
}
.field-error[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {
  font-size: 11px;
  flex-shrink: 0;
}
.form-options[_ngcontent-%COMP%] {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 6px 0 24px;
}
.remember-label[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 12.5px;
  color: rgba(255, 255, 255, .45);
  cursor: pointer;
}
.remember-label[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {
  width: 14px;
  height: 14px;
  accent-color: #2E7D6B;
  cursor: pointer;
}
.forgot-link[_ngcontent-%COMP%] {
  font-size: 12.5px;
  color: rgba(93, 212, 176, 0.8);
  text-decoration: none;
  font-weight: 500;
  transition: color .2s;
}
.forgot-link[_ngcontent-%COMP%]:hover {
  color: #6ee7c0;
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
  box-shadow: 0 4px 20px rgba(20, 54, 45, 0.55), 0 0 0 1px rgba(46, 125, 107, .3);
  letter-spacing: .2px;
}
.btn-signin[_ngcontent-%COMP%]:hover:not(:disabled) {
  background-position: 0 0;
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(20, 54, 45, 0.7), 0 0 0 1px rgba(46, 125, 107, .5);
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
.alert-error[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 9px;
  margin-top: 16px;
  background: rgba(220, 38, 38, 0.08);
  border: 1px solid rgba(220, 38, 38, 0.22);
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
    padding: 28px 28px 24px;
  }
  .brand-features[_ngcontent-%COMP%] {
    display: none;
  }
  .brand-divider[_ngcontent-%COMP%] {
    margin: 14px 0;
  }
  .brand-title[_ngcontent-%COMP%] {
    font-size: 19px;
  }
  .form-panel[_ngcontent-%COMP%] {
    padding: 32px 28px;
  }
  .form-card[_ngcontent-%COMP%] {
    max-width: 100%;
  }
  .bg-ecg[_ngcontent-%COMP%] {
    bottom: 20px;
  }
}
@media (max-width: 420px) {
  .login-panel[_ngcontent-%COMP%] {
    margin: 10px;
    border-radius: 20px;
  }
  .brand-panel[_ngcontent-%COMP%] {
    padding: 22px 20px 18px;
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
  .form-header[_ngcontent-%COMP%] {
    margin-bottom: 20px;
  }
  .form-group[_ngcontent-%COMP%] {
    margin-bottom: 14px;
  }
}
/*# sourceMappingURL=login.css.map */`] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LoginComponent, [{
    type: Component,
    args: [{ selector: "app-login", standalone: true, imports: [CommonModule, FormsModule, RouterModule], template: `<div class="login-page">

  <!-- \u2500\u2500 Premium Background \u2500\u2500 -->
  <div class="login-bg">

    <!-- Depth gradient orbs -->
    <div class="bg-orb orb-1"></div>
    <div class="bg-orb orb-2"></div>
    <div class="bg-orb orb-3"></div>
    <div class="bg-orb orb-4"></div>

    <!-- Hexagonal mesh overlay -->
    <div class="bg-hex"></div>

    <!-- Glowing spotlight behind panel -->
    <div class="bg-spotlight"></div>

    <!-- Floating medical crosses -->
    <div class="bg-crosses">
      <span class="cross c1"><i class="bi bi-plus-lg"></i></span>
      <span class="cross c2"><i class="bi bi-plus-lg"></i></span>
      <span class="cross c3"><i class="bi bi-plus-lg"></i></span>
      <span class="cross c4"><i class="bi bi-plus-lg"></i></span>
      <span class="cross c5"><i class="bi bi-plus-lg"></i></span>
      <span class="cross c6"><i class="bi bi-heart-pulse"></i></span>
      <span class="cross c7"><i class="bi bi-shield-heart"></i></span>
    </div>

    <!-- ECG / Heartbeat line -->
    <svg class="bg-ecg" viewBox="0 0 1440 120" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <path class="ecg-path" d="
        M-60,60 L120,60 L148,60 L162,30 L176,90 L190,8 L204,90 L218,60 L400,60
        L428,60 L442,30 L456,90 L470,8 L484,90 L498,60 L680,60
        L708,60 L722,30 L736,90 L750,8 L764,90 L778,60 L960,60
        L988,60 L1002,30 L1016,90 L1030,8 L1044,90 L1058,60 L1240,60
        L1268,60 L1282,30 L1296,90 L1310,8 L1324,90 L1338,60 L1500,60
      "/>
    </svg>

  </div>

  <!-- \u2500\u2500 Split Panel \u2500\u2500 -->
  <div class="login-panel">

    <!-- Left: Brand info -->
    <div class="brand-panel">
      <div class="brand-logo">
        <img src="assets/images/brand/pms.png" alt="Pampanga Medical Society" class="brand-logo-img" />
      </div>
      <h1 class="brand-title">PMS Admin Portal</h1>
      <p class="brand-sub">Pampanga Medical Society</p>

      <div class="brand-divider"></div>

      <ul class="brand-features">
        <li>
          <div class="feat-icon"><i class="bi bi-people-fill"></i></div>
          <div>
            <strong>Member Management</strong>
            <span>Manage doctor profiles, dues, and CPD records</span>
          </div>
        </li>
        <li>
          <div class="feat-icon"><i class="bi bi-ballot-fill"></i></div>
          <div>
            <strong>Elections &amp; Surveys</strong>
            <span>Run elections and gather member feedback</span>
          </div>
        </li>
        <li>
          <div class="feat-icon"><i class="bi bi-journal-check"></i></div>
          <div>
            <strong>CPD Compliance</strong>
            <span>Track and verify continuing education records</span>
          </div>
        </li>
      </ul>

      <div class="brand-badges">
        <span class="brand-badge">PRC Accredited</span>
        <span class="brand-badge">PMA Affiliated</span>
        <span class="brand-badge">DOH Registered</span>
      </div>
    </div>

    <!-- Right: Login form -->
    <div class="form-panel">
      <div class="form-card">

        <div class="form-header">
          <div class="form-icon"><i class="bi bi-lock-fill"></i></div>
          <div>
            <h2>Admin Sign In</h2>
            <p>Authorized personnel only</p>
          </div>
        </div>

        <form (ngSubmit)="onSubmit()" #loginForm="ngForm">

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
                placeholder="admin&#64;pampangamedical.org"
              />
              <i class="bi bi-person-circle input-icon"></i>
            </div>
            <div class="field-error" *ngIf="emailField.invalid && emailField.touched">
              <i class="bi bi-exclamation-circle-fill"></i>
              <span *ngIf="emailField.errors?.['required']">Email is required</span>
              <span *ngIf="emailField.errors?.['email']">Enter a valid email</span>
            </div>
          </div>

          <div class="form-group">
            <label for="password"><i class="bi bi-lock-fill"></i> Password</label>
            <div class="input-wrap">
              <input
                id="password"
                [type]="showPassword ? 'text' : 'password'"
                class="form-control"
                [(ngModel)]="password"
                name="password"
                #passwordField="ngModel"
                required
                placeholder="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"
              />
              <i
                class="bi toggle-pwd"
                [class.bi-eye]="!showPassword"
                [class.bi-eye-slash]="showPassword"
                (click)="togglePassword()"
              ></i>
            </div>
            <div class="field-error" *ngIf="passwordField.invalid && passwordField.touched">
              <i class="bi bi-exclamation-circle-fill"></i> Password is required
            </div>
          </div>

          <div class="form-options">
            <label class="remember-label">
              <input type="checkbox" [(ngModel)]="rememberMe" name="rememberMe" />
              <span>Remember me</span>
            </label>
            <a routerLink="/admin/forgot-password" class="forgot-link">Forgot password?</a>
          </div>

          <button type="submit" class="btn-signin" [disabled]="loginForm.invalid || isLoading">
            <span class="btn-spinner" *ngIf="isLoading"></span>
            <i class="bi bi-box-arrow-in-right" *ngIf="!isLoading"></i>
            {{ isLoading ? 'Signing in\u2026' : 'Sign In' }}
          </button>

          <div class="alert-error" *ngIf="errorMessage">
            <i class="bi bi-shield-exclamation"></i>
            <span>{{ errorMessage }}</span>
          </div>

        </form>

        <div class="form-footer">
          <i class="bi bi-shield-lock-fill"></i>
          &copy; {{ currentYear }} Pampanga Medical Society &mdash; Secure Admin Access
        </div>

      </div>
    </div>

  </div>
</div>
`, styles: [`/* src/app/pages/admin/auth/login/login.css */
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
      rgba(20, 54, 45, 0.75) 0%,
      rgba(14, 42, 35, 0.4) 50%,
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
      rgba(46, 125, 107, 0.5) 0%,
      rgba(20, 54, 45, 0.25) 55%,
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
      rgba(10, 80, 60, 0.4) 0%,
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
      rgba(30, 100, 80, 0.3) 0%,
      transparent 70%);
  top: 10%;
  right: 30%;
  animation-duration: 14s;
  animation-delay: -3s;
}
@keyframes orbDrift {
  0% {
    transform: translate(0px, 0px) scale(1);
  }
  33% {
    transform: translate(18px, -14px) scale(1.04);
  }
  66% {
    transform: translate(-12px, 20px) scale(0.97);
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
  opacity: 1;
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
      rgba(20, 54, 45, 0.22) 0%,
      rgba(46, 125, 107, 0.08) 40%,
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
  color: rgba(46, 125, 107, 0.12);
}
.c7 {
  top: 75%;
  right: 3%;
  font-size: 18px;
  animation-duration: 28s;
  animation-delay: -20s;
  color: rgba(46, 125, 107, 0.10);
}
@keyframes floatCross {
  0% {
    transform: translateY(0px) rotate(0deg);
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
    transform: translateY(0px) rotate(0deg);
    opacity: .5;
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
    opacity: .6;
  }
  100% {
    stroke-dashoffset: -600;
    opacity: 0;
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
      rgba(2, 12, 16, 0.55) 100%);
  pointer-events: none;
}
.login-panel {
  position: relative;
  z-index: 10;
  display: grid;
  grid-template-columns: 1fr 1fr;
  width: 100%;
  max-width: 980px;
  min-height: 600px;
  border-radius: 28px;
  overflow: hidden;
  box-shadow:
    0 40px 80px rgba(0, 0, 0, 0.65),
    0 0 0 1px rgba(255, 255, 255, 0.07),
    inset 0 1px 0 rgba(255, 255, 255, 0.05);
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
  align-items: center;
  text-align: center;
  position: relative;
  overflow: hidden;
  border-right: 1px solid rgba(46, 125, 107, 0.2);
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
      rgba(46, 125, 107, 0.18) 0%,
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
      rgba(20, 54, 45, 0.35) 0%,
      transparent 65%);
  pointer-events: none;
}
.brand-logo {
  width: 80px;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
  animation: logoGlow 5s ease-in-out infinite alternate;
}
@keyframes logoGlow {
  from {
    filter: drop-shadow(0 0 8px rgba(0, 200, 140, 0.4));
  }
  to {
    filter: drop-shadow(0 0 20px rgba(0, 200, 140, 0.75));
  }
}
.brand-logo-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
  mix-blend-mode: screen;
}
.brand-title {
  font-size: 23px;
  font-weight: 800;
  color: rgba(255, 255, 255, 0.95);
  margin-bottom: 5px;
  letter-spacing: -.3px;
}
.brand-sub {
  font-size: 12.5px;
  color: rgba(255, 255, 255, 0.4);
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
  margin: 24px 0;
}
.brand-features {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 20px;
  flex: 1;
}
.brand-features li {
  display: flex;
  align-items: flex-start;
  gap: 14px;
}
.brand-features strong {
  display: block;
  font-size: 13px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.85);
  margin-bottom: 3px;
}
.brand-features span {
  font-size: 11.5px;
  color: rgba(255, 255, 255, 0.38);
  line-height: 1.5;
}
.feat-icon {
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  border-radius: 10px;
  background: rgba(46, 125, 107, 0.14);
  border: 1px solid rgba(46, 125, 107, 0.25);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 15px;
  color: #5dd4b0;
  margin-top: 1px;
  transition: background .2s, border-color .2s;
}
.brand-features li:hover .feat-icon {
  background: rgba(46, 125, 107, 0.25);
  border-color: rgba(46, 125, 107, 0.5);
}
.brand-badges {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: 28px;
  padding-top: 20px;
  border-top: 1px solid rgba(255, 255, 255, .07);
}
.brand-badge {
  font-size: 10px;
  font-weight: 700;
  padding: 4px 12px;
  border-radius: 20px;
  background: rgba(46, 125, 107, 0.12);
  border: 1px solid rgba(46, 125, 107, 0.28);
  color: rgba(110, 210, 180, 0.7);
  letter-spacing: .4px;
  text-transform: uppercase;
}
.form-panel {
  background: rgba(8, 18, 28, 0.96);
  backdrop-filter: blur(20px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 44px 40px;
}
.form-card {
  width: 100%;
  max-width: 360px;
}
.form-header {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 32px;
}
.form-icon {
  width: 50px;
  height: 50px;
  flex-shrink: 0;
  border-radius: 14px;
  background: rgba(46, 125, 107, 0.12);
  border: 1px solid rgba(46, 125, 107, 0.28);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  color: #5dd4b0;
}
.form-header h2 {
  font-size: 20px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.92);
  margin-bottom: 3px;
}
.form-header p {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.3);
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
  letter-spacing: .5px;
}
.form-group label i {
  font-size: 11px;
  color: rgba(46, 125, 107, .7);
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
    border-color .2s,
    background .2s,
    box-shadow .2s;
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
  -webkit-text-fill-color: rgba(255, 255, 255, .88);
}
.input-icon {
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: rgba(255, 255, 255, .18);
  font-size: 18px;
  pointer-events: none;
}
.toggle-pwd {
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: rgba(255, 255, 255, .25);
  font-size: 18px;
  cursor: pointer;
  z-index: 5;
  transition: color .2s;
}
.toggle-pwd:hover {
  color: rgba(110, 210, 180, .8);
}
.field-error {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  color: #f87171;
  margin-top: 7px;
  background: rgba(248, 113, 113, 0.08);
  border: 1px solid rgba(248, 113, 113, .2);
  padding: 5px 10px;
  border-radius: 8px;
}
.field-error i {
  font-size: 11px;
  flex-shrink: 0;
}
.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 6px 0 24px;
}
.remember-label {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 12.5px;
  color: rgba(255, 255, 255, .45);
  cursor: pointer;
}
.remember-label input {
  width: 14px;
  height: 14px;
  accent-color: #2E7D6B;
  cursor: pointer;
}
.forgot-link {
  font-size: 12.5px;
  color: rgba(93, 212, 176, 0.8);
  text-decoration: none;
  font-weight: 500;
  transition: color .2s;
}
.forgot-link:hover {
  color: #6ee7c0;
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
  box-shadow: 0 4px 20px rgba(20, 54, 45, 0.55), 0 0 0 1px rgba(46, 125, 107, .3);
  letter-spacing: .2px;
}
.btn-signin:hover:not(:disabled) {
  background-position: 0 0;
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(20, 54, 45, 0.7), 0 0 0 1px rgba(46, 125, 107, .5);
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
.alert-error {
  display: flex;
  align-items: center;
  gap: 9px;
  margin-top: 16px;
  background: rgba(220, 38, 38, 0.08);
  border: 1px solid rgba(220, 38, 38, 0.22);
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
    padding: 28px 28px 24px;
  }
  .brand-features {
    display: none;
  }
  .brand-divider {
    margin: 14px 0;
  }
  .brand-title {
    font-size: 19px;
  }
  .form-panel {
    padding: 32px 28px;
  }
  .form-card {
    max-width: 100%;
  }
  .bg-ecg {
    bottom: 20px;
  }
}
@media (max-width: 420px) {
  .login-panel {
    margin: 10px;
    border-radius: 20px;
  }
  .brand-panel {
    padding: 22px 20px 18px;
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
  .form-header {
    margin-bottom: 20px;
  }
  .form-group {
    margin-bottom: 14px;
  }
}
/*# sourceMappingURL=login.css.map */
`] }]
  }], () => [{ type: AuthService }, { type: TokenService }, { type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LoginComponent, { className: "LoginComponent", filePath: "app/pages/admin/auth/login/login.ts", lineNumber: 15 });
})();
export {
  LoginComponent
};
//# sourceMappingURL=chunk-37A3ZABF.js.map
